import { afterEach, describe, expect, it, vi } from "vitest";
import { pingCronHeartbeat } from "@/lib/cron-heartbeat";

describe("pingCronHeartbeat", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("não faz requisição quando CRON_HEARTBEAT_URL está ausente ou vazia", async () => {
    const fetchMock = vi.fn();

    await pingCronHeartbeat({ ok: true }, undefined, fetchMock);
    await pingCronHeartbeat({ ok: false, error: new Error("boom") }, "   ", fetchMock);

    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("faz ping na URL base (removendo barra final) em caso de sucesso", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response("OK", { status: 200 }));

    await pingCronHeartbeat(
      { ok: true, summary: "created 2026-12-14 (ciencia)" },
      "https://hc-ping.com/abc-123///",
      fetchMock,
    );

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://hc-ping.com/abc-123");
    expect(init.method).toBe("POST");
    expect(init.body).toBe("created 2026-12-14 (ciencia)");
  });

  it("usa GET quando sucesso não tem resumo", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response("OK", { status: 200 }));

    await pingCronHeartbeat({ ok: true }, "https://hc-ping.com/abc-123", fetchMock);

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://hc-ping.com/abc-123");
    expect(init.method).toBe("GET");
    expect(init.body).toBeUndefined();
  });

  it("envia POST para /fail com a mensagem do erro em caso de falha", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response("OK", { status: 200 }));

    await pingCronHeartbeat(
      { ok: false, error: new Error("Gemini timeout") },
      "https://hc-ping.com/abc-123/",
      fetchMock,
    );

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://hc-ping.com/abc-123/fail");
    expect(init.method).toBe("POST");
    expect(init.body).toBe("Gemini timeout");
  });

  it("inclui error.cause no resumo enviado para /fail", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response("OK", { status: 200 }));
    const rootCause = new Error("503 Service Unavailable");
    const wrapped = new Error("Gemini falhou após 3 tentativas", { cause: rootCause });

    await pingCronHeartbeat({ ok: false, error: wrapped }, "https://hc-ping.com/abc-123", fetchMock);

    const [, init] = fetchMock.mock.calls[0];
    expect(init.body).toBe("Gemini falhou após 3 tentativas: 503 Service Unavailable");
  });

  it("remove URLs e tokens Bearer da mensagem e da causa antes de enviar ao heartbeat", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response("OK", { status: 200 }));
    const rootCause = new Error("Falha em https://segredo.upstash.io/get?token=abc com Bearer tok_12345");
    const wrapped = new Error("Gemini falhou após 3 tentativas", { cause: rootCause });

    await pingCronHeartbeat({ ok: false, error: wrapped }, "https://hc-ping.com/abc-123", fetchMock);

    const [, init] = fetchMock.mock.calls[0];
    expect(init.body).toBe("Gemini falhou após 3 tentativas: Falha em [url] com Bearer [redacted]");
  });

  it("lida com ciclo em error.cause sem entrar em loop infinito", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response("OK", { status: 200 }));
    const cyclic = new Error("erro cíclico");
    cyclic.cause = cyclic;

    await pingCronHeartbeat({ ok: false, error: cyclic }, "https://hc-ping.com/abc-123", fetchMock);

    const [, init] = fetchMock.mock.calls[0];
    expect(init.body).toBe("erro cíclico");
  });

  it("nunca propaga erro se o serviço de heartbeat falhar ou retornar status 5xx", async () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    const failingFetch = vi.fn().mockRejectedValue(new Error("network down"));
    const status500Fetch = vi.fn().mockResolvedValue(new Response("err", { status: 503 }));

    await expect(
      pingCronHeartbeat({ ok: true }, "https://hc-ping.com/abc-123", failingFetch),
    ).resolves.toBeUndefined();

    await expect(
      pingCronHeartbeat({ ok: true }, "https://hc-ping.com/abc-123", status500Fetch),
    ).resolves.toBeUndefined();

    expect(errorSpy).toHaveBeenCalledTimes(2);
  });
});
