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

  it("remove URLs e tokens Bearer da mensagem de erro antes de enviar ao heartbeat", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response("OK", { status: 200 }));

    await pingCronHeartbeat(
      { ok: false, error: new Error("Falha em https://segredo.upstash.io/get?token=abc com Bearer tok_12345") },
      "https://hc-ping.com/abc-123",
      fetchMock,
    );

    const [, init] = fetchMock.mock.calls[0];
    expect(init.body).toBe("Falha em [url] com Bearer [redacted]");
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
