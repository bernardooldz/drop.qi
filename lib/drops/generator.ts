import "server-only";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import { CATEGORY_THEMES } from "@/lib/categories";
import { FIXTURE_FACTS, fixturesAllowed } from "@/lib/drops/fixtures";
import { CONTENT_MAX, TITLE_MAX, generatedDropSchema, type GeneratedDrop } from "@/lib/drops/schema";
import type { DropCategory } from "@/types/drop";

interface GenerateInput {
  category: DropCategory;
  // Evita a IA repetir assuntos recentes.
  recentTitles: string[];
}

const MAX_ATTEMPTS = 3;
// 15s por tentativa × 3 = até 45s, deixando folga nos 60s do /api/cron para Redis + heartbeat.
export const ATTEMPT_TIMEOUT_MS = 15_000;
const DEFAULT_MODEL = "gemini-flash-latest";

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
  { category, recentTitles }: GenerateInput,
  angle: string = EDITORIAL_ANGLES[Math.floor(Math.random() * EDITORIAL_ANGLES.length)],
): string {
  const categoryName = CATEGORY_THEMES[category].name;
  const avoid = recentTitles.length > 0 ? recentTitles.map((title) => `- ${title}`).join("\n") : "- (nenhum)";

  return `Você escreve o "Drop.QI", um app que entrega UMA curiosidade por dia para deixar a pessoa "1% mais inteligente".

Escreva uma curiosidade da categoria "${categoryName}", priorizando este recorte: ${angle}.

Regras:
- Fato real, verificável e amplamente documentado. Na dúvida sobre um número ou data, escolha outro fato.
- Evite curiosidades clichês muito batidas na internet (como mel que não estraga, polvos com três corações, dia em Vênus maior que o ano, altura de Napoleão, guerra dos emus, origem do nome Mario ou do primeiro "bug" de computador). Prefira fatos menos óbvios e igualmente verificáveis.
- Surpreendente o bastante para a pessoa querer contar para alguém no almoço.
- Português do Brasil, tom leve e jovem, sem gírias forçadas e sem emojis.
- "title": manchete de no máximo ${TITLE_MAX} caracteres, sem ponto final.
- "content": no máximo ${CONTENT_MAX} caracteres, explica o fato e por que ele é curioso. Não repita o título.
- Não use nenhum destes assuntos recentes:
${avoid}`;
}

export async function generateDrop(input: GenerateInput): Promise<GeneratedDrop> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    if (!fixturesAllowed()) throw new Error("GEMINI_API_KEY ausente em produção.");
    return fixtureDrop(input);
  }

  const ai = new GoogleGenAI({ apiKey });
  let lastError: unknown;

  // Retenta em caso de timeout ou resposta fora dos limites (ex.: conteúdo longo demais).
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: process.env.GEMINI_MODEL || DEFAULT_MODEL,
        contents: buildPrompt(input),
        config: {
          abortSignal: AbortSignal.timeout(ATTEMPT_TIMEOUT_MS),
          thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL },
          responseMimeType: "application/json",
          responseJsonSchema: RESPONSE_SCHEMA,
          temperature: 1,
        },
      });
      return generatedDropSchema.parse(JSON.parse(response.text ?? ""));
    } catch (error) {
      lastError = error;
      console.warn(`[gemini] tentativa ${attempt}/${MAX_ATTEMPTS} falhou`, error);
    }
  }

  throw new Error(`Gemini falhou após ${MAX_ATTEMPTS} tentativas`, { cause: lastError });
}

function fixtureDrop({ category, recentTitles }: GenerateInput): GeneratedDrop {
  const facts = FIXTURE_FACTS[category];
  return facts.find((fact) => !recentTitles.includes(fact.title)) ?? facts[0];
}
