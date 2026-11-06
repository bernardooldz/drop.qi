import { timingSafeEqual } from "node:crypto";

// A Vercel envia `Authorization: Bearer <CRON_SECRET>` nas chamadas de cron.
// Sem segredo configurado, só libera em desenvolvimento (para testar com curl local).
export function isCronAuthorized(authorization: string | null, secret: string | undefined, nodeEnv: string | undefined) {
  if (!secret) return nodeEnv === "development";
  if (!authorization) return false;

  const expected = Buffer.from(`Bearer ${secret}`);
  const received = Buffer.from(authorization);
  // Comparação em tempo constante: não vaza quantos caracteres batem.
  return expected.length === received.length && timingSafeEqual(expected, received);
}
