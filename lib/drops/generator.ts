import "server-only";
import { GoogleGenAI } from "@google/genai";
import { CATEGORY_THEMES } from "@/lib/categories";
import { EVENT_FIXTURE_FACTS, FIXTURE_FACTS, fixturesAllowed } from "@/lib/drops/fixtures";
import { CONTENT_MAX, TITLE_MAX, generatedDropSchema, type GeneratedDrop } from "@/lib/drops/schema";
import type { SeasonalEvent } from "@/lib/events";
import type { DropCategory } from "@/types/drop";

interface GenerateInput {
  category: DropCategory;
  // Quando ativo, o prompt gera curiosidades puramente sobre o evento sazonal.
  event?: SeasonalEvent | null;
  // Evita a IA repetir assuntos recentes.
  recentTitles: string[];
}

const MAX_ATTEMPTS = 3;
// 25s por tentativa × 3 + 7s de backoff (2s + 5s) = até 82s, deixando folga nos 90s do /api/cron.
export const ATTEMPT_TIMEOUT_MS = 25_000;
export const RETRY_DELAYS_MS = [2_000, 5_000] as const;
const DEFAULT_MODEL = "gemini-3.5-flash-lite";

const defaultSleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

// Recortes variados evitam que o modelo sempre caia no fato mais clichê da categoria.
const EDITORIAL_ANGLES = [
  "um detalhe pouco conhecido por trás de algo presente no dia a dia",
  "uma descoberta, invenção ou origem acidental e surpreendente",
  "um recorde, extremo ou fenômeno fora do comum pouco divulgado",
  "uma conexão inesperada entre épocas, lugares ou áreas diferentes",
  "um erro, gambiarra ou improviso que acabou fazendo história",
  "um bastidor curioso ou regra estranha que pouca gente sabe",
] as const;

// Mesma forma do generatedDropSchema, no formato JSON Schema aceito pelo Gemini.
const RESPONSE_SCHEMA = {
  type: "object",
  properties: {
    title: { type: "string", description: `Manchete curta e chamativa, até ${TITLE_MAX} caracteres.` },
    content: { type: "string", description: `A curiosidade explicada, até ${CONTENT_MAX} caracteres.` },
  },
  required: ["title", "content"],
  propertyOrdering: ["title", "content"],
};

export function buildPrompt(
  { category, event, recentTitles }: GenerateInput,
  angle: string = EDITORIAL_ANGLES[Math.floor(Math.random() * EDITORIAL_ANGLES.length)],
): string {
  const avoid = recentTitles.length > 0 ? recentTitles.map((title) => `- ${title}`).join("\n") : "- (nenhum)";

  const topicInstruction = event
    ? `Estamos no evento "${event.name}". Escreva uma curiosidade puramente sobre ${event.promptTopic}, priorizando este recorte: ${angle}.`
    : `Escreva uma curiosidade da categoria "${CATEGORY_THEMES[category].name}", priorizando este recorte: ${angle}.`;

  const clicheRule = event
    ? `Evite curiosidades clichês muito batidas sobre o tema (${event.promptAvoidCliches}). Prefira fatos menos óbvios e igualmente verificáveis.`
    : `Evite curiosidades clichês muito batidas na internet (como mel que não estraga, polvos com três corações, dia em Vênus maior que o ano, altura de Napoleão, guerra dos emus, origem do nome Mario ou do primeiro "bug" de computador). Prefira fatos menos óbvios e igualmente verificáveis.`;

  return `Você escreve o "Drop.QI", um app que entrega UMA curiosidade por dia para deixar a pessoa "1% mais inteligente".

${topicInstruction}

Regras:
- Fato real, verificável e amplamente documentado. Na dúvida sobre um número ou data, escolha outro fato.
- ${clicheRule}
- Surpreendente o bastante para a pessoa querer contar para alguém no almoço.
- Português do Brasil, tom leve e jovem, sem gírias forçadas e sem emojis.
- "title": manchete de no máximo ${TITLE_MAX} caracteres, sem ponto final.
- "content": no máximo ${CONTENT_MAX} caracteres, explica o fato e por que ele é curioso. Não repita o título.
- Não use nenhum destes assuntos recentes:
${avoid}`;
}

interface GenerateOptions {
  sleep?: (ms: number) => Promise<void>;
  requestText?: (prompt: string) => Promise<string | undefined>;
}

export async function generateDrop(input: GenerateInput, options: GenerateOptions = {}): Promise<GeneratedDrop> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey && !options.requestText) {
    if (!fixturesAllowed()) throw new Error("GEMINI_API_KEY ausente em produção.");
    return fixtureDrop(input);
  }

  const sleep = options.sleep ?? defaultSleep;
  const requestText = options.requestText ?? createGeminiRequester(apiKey!);
  let lastError: unknown;

  // Retenta com backoff em caso de timeout, erro transitório da API ou resposta fora dos limites.
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    try {
      const text = await requestText(buildPrompt(input));
      return generatedDropSchema.parse(JSON.parse(text ?? ""));
    } catch (error) {
      lastError = error;
      console.warn(`[gemini] tentativa ${attempt}/${MAX_ATTEMPTS} falhou`, error);
      const delayMs = RETRY_DELAYS_MS[attempt - 1];
      if (attempt < MAX_ATTEMPTS && delayMs) {
        await sleep(delayMs);
      }
    }
  }

  throw new Error(`Gemini falhou após ${MAX_ATTEMPTS} tentativas`, { cause: lastError });
}

function createGeminiRequester(apiKey: string) {
  const ai = new GoogleGenAI({ apiKey });
  const model = process.env.GEMINI_MODEL || DEFAULT_MODEL;
  return async (prompt: string) => {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        abortSignal: AbortSignal.timeout(ATTEMPT_TIMEOUT_MS),
        responseMimeType: "application/json",
        responseJsonSchema: RESPONSE_SCHEMA,
        temperature: 1,
      },
    });
    return response.text;
  };
}

function fixtureDrop({ category, event, recentTitles }: GenerateInput): GeneratedDrop {
  const facts = event ? EVENT_FIXTURE_FACTS[event.id] : FIXTURE_FACTS[category];
  return facts.find((fact) => !recentTitles.includes(fact.title)) ?? facts[0];
}
