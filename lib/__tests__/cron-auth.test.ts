import { describe, expect, it } from "vitest";
import { isCronAuthorized } from "@/lib/cron-auth";

describe("isCronAuthorized", () => {
  it("aceita o Bearer correto", () => {
    expect(isCronAuthorized("Bearer s3gredo", "s3gredo", "production")).toBe(true);
  });

  it("rejeita segredo errado, ausente ou de tamanho diferente", () => {
    expect(isCronAuthorized("Bearer errado!", "s3gredo", "production")).toBe(false);
    expect(isCronAuthorized(null, "s3gredo", "production")).toBe(false);
    expect(isCronAuthorized("Bearer s3gredo-extra", "s3gredo", "production")).toBe(false);
  });

  it("sem CRON_SECRET só libera em desenvolvimento", () => {
    expect(isCronAuthorized(null, undefined, "development")).toBe(true);
    expect(isCronAuthorized(null, undefined, "production")).toBe(false);
    expect(isCronAuthorized("Bearer qualquer", "", "production")).toBe(false);
    expect(isCronAuthorized("Bearer    ", "   ", "production")).toBe(false);
  });
});
