const HEARTBEAT_TIMEOUT_MS = 5_000;
const MAX_SUMMARY_LENGTH = 500;

export type HeartbeatOutcome =
  | { ok: true; summary?: string }
  | { ok: false; error: unknown };

// Healthchecks.io (e serviços compatíveis): ping na URL base confirma execução;
// POST em `<url>/fail` dispara alerta imediato com o resumo do erro.
export async function pingCronHeartbeat(
  outcome: HeartbeatOutcome,
  heartbeatUrl: string | undefined = process.env.CRON_HEARTBEAT_URL,
  fetchImpl: typeof fetch = fetch,
): Promise<void> {
  const baseUrl = heartbeatUrl?.trim().replace(/\/+$/, "");
  if (!baseUrl) return;

  const targetUrl = outcome.ok ? baseUrl : `${baseUrl}/fail`;
  const body = outcome.ok ? outcome.summary : formatErrorSummary(outcome.error);

  try {
    const response = await fetchImpl(targetUrl, {
      method: body ? "POST" : "GET",
      headers: body ? { "content-type": "text/plain; charset=utf-8" } : undefined,
      body,
      signal: AbortSignal.timeout(HEARTBEAT_TIMEOUT_MS),
    });

    if (!response.ok) {
      console.error(`[cron] heartbeat retornou HTTP ${response.status}`);
    }
  } catch (error) {
    // Nunca propaga erro de observabilidade para não mascarar o resultado do cron.
    console.error("[cron] falha ao enviar heartbeat", error);
  }
}

const MAX_CAUSE_DEPTH = 3;

function formatErrorSummary(error: unknown): string {
  const parts: string[] = [];
  const seen = new Set<unknown>();
  let current: unknown = error;

  for (let depth = 0; depth < MAX_CAUSE_DEPTH && current !== undefined && current !== null && !seen.has(current); depth++) {
    seen.add(current);
    const text = extractErrorText(current);
    if (text) parts.push(text);
    current = current instanceof Error ? current.cause : undefined;
  }

  return sanitizeSummary(parts.join(": ")) || "Erro desconhecido ao publicar o drop do dia";
}

function extractErrorText(error: unknown): string {
  if (error instanceof Error) {
    return error.message.trim() || error.name;
  }
  if (typeof error === "string") {
    return error.trim();
  }
  return "";
}

// Evita vazar URLs internas (ex.: Upstash) ou tokens em mensagens de erro enviadas a serviço externo.
function sanitizeSummary(text: string): string {
  return text
    .replace(/Bearer\s+[A-Za-z0-9\-._~+/]+=*/gi, "Bearer [redacted]")
    .replace(/https?:\/\/[^\s"'<>]+/gi, "[url]")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, MAX_SUMMARY_LENGTH);
}
