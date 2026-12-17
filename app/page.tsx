import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { DropStage } from "@/components/DropStage";
import { JsonLd } from "@/components/JsonLd";
import { NextDropBadge } from "@/components/NextDropBadge";
import { VisitTracker } from "@/components/VisitTracker";
import { dropIdToDateKey, toDateKey, todayParts } from "@/lib/dates";
import { getCurrentDrop } from "@/lib/drops/queries";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, shareMetadata, siteUrl } from "@/lib/site";
import type { DailyDrop } from "@/types/drop";

// Página estática: o cron revalida a tag "drops" ao publicar; 24h é só a rede de segurança.
export const revalidate = 86400;

// A curiosidade do dia vira a descrição: é o que aparece ao colar o link no WhatsApp.
export async function generateMetadata(): Promise<Metadata> {
  const current = await getCurrentDrop(todayParts());
  const title = `${SITE_NAME} — ${SITE_TAGLINE}`;
  const description = current ? `Você sabia? ${current.drop.title}. ${current.drop.content}` : SITE_DESCRIPTION;

  return shareMetadata({ title, description, path: "/", imageVersion: current ? dropIdToDateKey(current.drop.id) : undefined });
}

export default async function HomePage() {
  const today = todayParts();
  const current = await getCurrentDrop(today);

  if (!current) return <FirstDropSoon />;

  const dropDateKey = toDateKey(current.date);

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col items-center gap-24 px-4 pb-16 pt-14 sm:px-6 lg:pt-20">
      <VisitTracker dateKey={dropDateKey} />
      <JsonLd data={structuredData(current.drop)} />
      <DropStage drop={current.drop} />

      <div className="flex flex-col items-center gap-5 sm:flex-row">
        <Link
          href="/calendario"
          className="btn-brutal inline-flex rotate-1 items-center gap-2 bg-category-pop px-5 py-3 font-display font-bold uppercase"
        >
          <CalendarDays aria-hidden className="size-5" strokeWidth={2.5} />
          Ver meu calendário
          <ArrowRight aria-hidden className="size-5" strokeWidth={2.5} />
        </Link>
        <NextDropBadge dateKey={dropDateKey} />
      </div>
    </main>
  );
}

function structuredData(drop: DailyDrop) {
  const url = siteUrl().toString();
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", name: SITE_NAME, description: SITE_DESCRIPTION, url, inLanguage: "pt-BR" },
      {
        "@type": "Article",
        headline: drop.title,
        articleBody: drop.content,
        articleSection: drop.categoryName,
        datePublished: dropIdToDateKey(drop.id),
        inLanguage: "pt-BR",
        mainEntityOfPage: url,
        image: new URL("/opengraph-image", url).toString(),
        publisher: { "@type": "Organization", name: SITE_NAME, url },
      },
    ],
  };
}

// Banco vazio (antes do primeiro cron): sem drop atual nem de ontem.
function FirstDropSoon() {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col items-center px-4 pb-16 pt-16 text-center sm:px-6">
      <div className="w-36 motion-safe:animate-float">
        <Image src="/mascots/cerebro/cerebro-02-ideia.png" alt="" width={243} height={259} className="h-auto w-full" />
      </div>
      <h1 className="mt-6 font-display text-4xl font-bold">O primeiro drop está a caminho</h1>
      <p className="mt-3 text-ink/70">Todo dia às 06:00 chega uma curiosidade nova. Volte daqui a pouco!</p>
    </main>
  );
}
