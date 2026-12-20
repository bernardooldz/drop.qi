import type { Metadata } from "next";

export const SITE_NAME = "Drop.QI";
export const SITE_TAGLINE = "1% Mais Inteligente Todo Dia";
export const SITE_DESCRIPTION =
  "Uma curiosidade nova por dia, gerada por IA: ciência, história bizarra, natureza, cultura pop e tecnologia em 30 segundos de leitura.";
export const SITE_REPO_URL = "https://github.com/bernardooldz/drop.qi";
export const THEME_COLOR = "#F4F0E6";

export const OPEN_GRAPH_BASE = {
  type: "website",
  locale: "pt_BR",
  siteName: SITE_NAME,
} as const;


// Uma página que define `openGraph`/`twitter` substitui os objetos do layout inteiros (merge raso)
// e perde até a imagem gerada. Este helper monta o conjunto completo de uma vez.
interface ShareMetadataInput {
  title: string;
  description: string;
  path: string;
  // Muda o endereço da imagem a cada drop: WhatsApp e cia. guardam a prévia pelo URL.
  imageVersion?: string;
}

export function shareMetadata({ title, description, path, imageVersion }: ShareMetadataInput): Metadata {
  // Imagem gerada em app/opengraph-image.tsx a partir do drop atual.
  const image = {
    url: imageVersion ? `/opengraph-image?v=${imageVersion}` : "/opengraph-image",
    width: 1200,
    height: 630,
    alt: `Curiosidade do dia no ${SITE_NAME}`,
  };
  return {
    description,
    alternates: { canonical: path },
    openGraph: { ...OPEN_GRAPH_BASE, title, description, url: path, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

// Base de todos os links absolutos (canonical, sitemap, Open Graph).
// SITE_URL para domínio próprio; senão o domínio de produção que a Vercel injeta.
export function siteUrl(): URL {
  if (process.env.SITE_URL) return new URL(process.env.SITE_URL);
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return new URL(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);
  return new URL("http://localhost:3000");
}
