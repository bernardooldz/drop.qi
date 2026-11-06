import type { MetadataRoute } from "next";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, THEME_COLOR } from "@/lib/site";

// Permite "Adicionar à tela inicial" no celular com nome, cores e ícones do app.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME} — ${SITE_TAGLINE}`,
    short_name: SITE_NAME,
    description: SITE_DESCRIPTION,
    lang: "pt-BR",
    start_url: "/",
    display: "standalone",
    background_color: THEME_COLOR,
    theme_color: THEME_COLOR,
    icons: [
      { src: "/logo/icones/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/logo/icones/icon-512.png", sizes: "512x512", type: "image/png" },
      // Versão com fundo preenchido: o Android recorta ícones "maskable" em círculo/squircle.
      { src: "/logo/icones/icon-512-fundo.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
