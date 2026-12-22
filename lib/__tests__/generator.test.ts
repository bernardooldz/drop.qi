import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { RETRY_DELAYS_MS, generateDrop } from "@/lib/drops/generator";

const VALID_DROP_JSON = JSON.stringify({
  title: "O papel-bolha nasceu como papel de parede",
  content:
    "Em 1957, dois engenheiros colaram duas cortinas de chuveiro tentando criar um papel de parede texturizado. A ideia falhou, mas virou embalagem de computadores da IBM.",
});

describe("generateDrop", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("retorna imediatamente quando a primeira tentativa funciona, sem esperar backoff", async () => {
    const sleep = vi.fn().mockResolvedValue(undefined);
    const requestText = vi.fn().mockResolvedValue(VALID_DROP_JSON);

    const drop = await generateDrop({ category: "tech", recentTitles: [] }, { sleep, requestText });

    expect(drop.title).toBe("O papel-bolha nasceu como papel de parede");
    expect(requestText).toHaveBeenCalledTimes(1);
    expect(sleep).not.toHaveBeenCalled();
  });

  it("aguarda backoff progressivo entre tentativas até conseguir gerar um drop válido", async () => {
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
    const sleep = vi.fn().mockResolvedValue(undefined);
    const requestText = vi
      .fn()
      .mockRejectedValueOnce(new Error("503 Service Unavailable"))
      .mockResolvedValueOnce(JSON.stringify({ title: "Curto", content: "curto demais" }))
      .mockResolvedValueOnce(VALID_DROP_JSON);

    const drop = await generateDrop({ category: "tech", recentTitles: [] }, { sleep, requestText });

    expect(drop.title).toBe("O papel-bolha nasceu como papel de parede");
    expect(requestText).toHaveBeenCalledTimes(3);
    expect(sleep.mock.calls.map(([ms]) => ms)).toEqual([...RETRY_DELAYS_MS]);
    expect(warnSpy).toHaveBeenCalledTimes(2);
  });

  it("propaga o último erro como cause e não espera backoff após a última tentativa", async () => {
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
    const sleep = vi.fn().mockResolvedValue(undefined);
    const finalError = new Error("503 Service Unavailable");
    const requestText = vi
      .fn()
      .mockRejectedValueOnce(new Error("timeout 1"))
      .mockRejectedValueOnce(new Error("timeout 2"))
      .mockRejectedValueOnce(finalError);

    let caught: unknown;
    try {
      await generateDrop({ category: "science", recentTitles: [] }, { sleep, requestText });
    } catch (error) {
      caught = error;
    }

    expect(caught).toBeInstanceOf(Error);
    expect((caught as Error).message).toBe("Gemini falhou após 3 tentativas");
    expect((caught as Error).cause).toBe(finalError);
    expect(requestText).toHaveBeenCalledTimes(3);
    expect(sleep.mock.calls.map(([ms]) => ms)).toEqual([...RETRY_DELAYS_MS]);
    expect(warnSpy).toHaveBeenCalledTimes(3);
  });
});
