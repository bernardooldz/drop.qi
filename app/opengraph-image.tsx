import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { todayParts } from "@/lib/dates";
import { getCurrentDrop } from "@/lib/drops/queries";
import { resolveDropTheme } from "@/lib/events";
import { SITE_NAME, SITE_TAGLINE, THEME_COLOR } from "@/lib/site";

// Imagem que aparece ao compartilhar o link (WhatsApp, X, LinkedIn...). Usa o drop atual
// e é revalidada junto com a página quando o cron invalida a tag "drops".
export const alt = `Curiosidade do dia no ${SITE_NAME}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const revalidate = 86400;

const fromRoot = (...path: string[]) => readFile(join(process.cwd(), ...path));

export default async function OpenGraphImage() {
  const [current, bold, medium, symbol] = await Promise.all([
    getCurrentDrop(todayParts()),
    fromRoot("assets/fonts/SpaceGrotesk-Bold.woff"),
    fromRoot("assets/fonts/SpaceGrotesk-Medium.woff"),
    fromRoot("public/logo/drop-qi-simbolo.png"),
  ]);
  const symbolSrc = `data:image/png;base64,${symbol.toString("base64")}`;
  const theme = current ? resolveDropTheme(current.drop) : null;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "56px 72px",
          backgroundColor: THEME_COLOR,
          backgroundImage: "radial-gradient(rgba(0,0,0,0.14) 2px, transparent 2px)",
          backgroundSize: "28px 28px",
          fontFamily: "Space Grotesk",
          color: "#000",
        }}
      >
        {current ? (
          <div
            style={{
              position: "relative",
              width: 780,
              display: "flex",
              flexDirection: "column",
              padding: "40px 44px",
              backgroundColor: current.drop.themeColor,
              border: "8px solid #000",
              boxShadow: "18px 18px 0 0 #000",
              transform: "rotate(-1.5deg)",
            }}
          >
            {theme?.tapeColor && (
              <div
                style={{
                  position: "absolute",
                  top: -22,
                  left: 310,
                  width: 160,
                  height: 40,
                  backgroundColor: theme.tapeColor,
                  border: "4px solid #000",
                  transform: "rotate(-3deg)",
                }}
              />
            )}
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div
                style={{
                  display: "flex",
                  padding: "6px 16px",
                  backgroundColor: "#fff",
                  border: "5px solid #000",
                  fontSize: 24,
                  fontWeight: 700,
                  textTransform: "uppercase",
                }}
              >
                {current.drop.categoryName}
              </div>
              <div
                style={{
                  display: "flex",
                  padding: "6px 14px",
                  backgroundColor: "#000",
                  color: THEME_COLOR,
                  fontSize: 20,
                  fontWeight: 700,
                  letterSpacing: 4,
                  textTransform: "uppercase",
                  transform: "rotate(-2deg)",
                }}
              >
                {theme?.kicker ?? "Você sabia?"}
              </div>
            </div>
            <div style={{ display: "flex", marginTop: 28, fontSize: 64, fontWeight: 700, lineHeight: 1.08, letterSpacing: -1.5 }}>
              {current.drop.title}
            </div>
          </div>
        ) : (
          <div style={{ display: "flex", fontSize: 72, fontWeight: 700, lineHeight: 1.05, width: 700 }}>
            Uma curiosidade nova todo dia.
          </div>
        )}

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 260 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse só aceita <img> */}
          <img src={symbolSrc} width={220} height={232} alt="" />
          <div style={{ display: "flex", marginTop: 12, fontSize: 52, fontWeight: 700 }}>{SITE_NAME}</div>
          <div style={{ display: "flex", marginTop: 4, fontSize: 22, fontWeight: 500, textAlign: "center" }}>{SITE_TAGLINE}</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Space Grotesk", data: bold, weight: 700, style: "normal" },
        { name: "Space Grotesk", data: medium, weight: 500, style: "normal" },
      ],
    },
  );
}
