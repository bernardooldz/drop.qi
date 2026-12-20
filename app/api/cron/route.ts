import { revalidateTag } from "next/cache";
import { isCronAuthorized } from "@/lib/cron-auth";
import { pingCronHeartbeat } from "@/lib/cron-heartbeat";
import { DROPS_TAG } from "@/lib/drops/queries";
import { publishTodayDrop } from "@/lib/drops/publish";

export const dynamic = "force-dynamic";
// 3 tentativas de até 25s no Gemini + folga para Redis e heartbeat (Fluid Compute suporta até 300s).
export const maxDuration = 90;

const NO_STORE_HEADERS = { "Cache-Control": "no-store" };

export async function GET(request: Request) {
  if (!isCronAuthorized(request.headers.get("authorization"), process.env.CRON_SECRET, process.env.NODE_ENV)) {
    return Response.json({ error: "Não autorizado" }, { status: 401, headers: NO_STORE_HEADERS });
  }

  try {
    const { status, drop } = await publishTodayDrop();
    revalidateTag(DROPS_TAG);
    await pingCronHeartbeat({ ok: true, summary: `${status} ${drop.id} (${drop.categoryId})` });
    return Response.json(
      { status, id: drop.id, categoryId: drop.categoryId },
      { status: status === "created" ? 201 : 200, headers: NO_STORE_HEADERS },
    );
  } catch (error) {
    console.error("[cron] falha ao publicar o drop do dia", error);
    await pingCronHeartbeat({ ok: false, error });
    return Response.json({ error: "Falha ao gerar o drop do dia" }, { status: 500, headers: NO_STORE_HEADERS });
  }
}
