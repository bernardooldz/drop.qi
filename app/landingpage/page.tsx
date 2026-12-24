import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Clock,
  Flame,
  Share2,
  Smartphone,
  Sparkles,
  Wand2,
} from "lucide-react";
import { CATEGORY_THEMES, type Mascot, type MascotPose } from "@/lib/categories";
import { SEASONAL_EVENTS, type SeasonalEvent } from "@/lib/events";
import { SITE_NAME, SITE_TAGLINE, shareMetadata } from "@/lib/site";
import type { DropCategory } from "@/types/drop";

const DESCRIPTION =
  "Conheça o Drop.QI: 1% mais inteligente todo dia, em 30 segundos, sem criar conta. Descubra as 5 categorias, os mascotes reativos e as edições sazonais.";

export const metadata: Metadata = {
  title: "Conheça o Drop.QI",
  ...shareMetadata({
    title: `Conheça o ${SITE_NAME} — ${SITE_TAGLINE}`,
    description: DESCRIPTION,
    path: "/landingpage",
  }),
};

// Página 100% estática: não lê Redis nem depende de dados dinâmicos em runtime.
const CATEGORY_ORDER: readonly DropCategory[] = ["science", "history", "nature", "pop", "tech"];

const CATEGORY_DESCRIPTIONS: Record<DropCategory, string> = {
  science: "Buracos negros, física quântica, experimentos malucos e descobertas que desafiam o senso comum.",
  history: "Guerras improváveis, personagens excêntricos e reviravoltas reais que parecem ficção.",
  nature: "Animais com superpoderes, plantas engenhosas e estratégias bizarras da evolução.",
  pop: "Bastidores de cinema, música, games, quadrinhos e acasos que moldaram clássicos.",
  tech: "Invenções acidentais, bugs lendários e a engenharia escondida no nosso cotidiano.",
};

const HOW_IT_WORKS = [
  {
    step: "01",
    color: "bg-category-science",
    icon: Sparkles,
    title: "1 curiosidade por dia, gerada por IA",
    description:
      "Todo dia às 06:00 BRT uma nova pílula de conhecimento vai ao ar — direta ao ponto, validada e feita para ler em cerca de 30 segundos.",
  },
  {
    step: "02",
    color: "bg-category-history",
    icon: Flame,
    title: "Sem conta: tudo salvo no seu aparelho",
    description:
      "Mantenha sua sequência diária, revisite dias anteriores no Calendário e guarde favoritos no Cofre — tudo local no navegador, zero login.",
  },
  {
    step: "03",
    color: "bg-category-pop",
    icon: Smartphone,
    title: "PWA e compartilhamento num toque",
    description:
      "Instale na tela inicial como um app leve e envie a curiosidade do dia no WhatsApp ou redes sociais com um clique.",
  },
] as const;

const SEASONAL_DATES: Record<SeasonalEvent["id"], string> = {
  christmas: "24 e 25 de dezembro",
  "new-year": "31 de dezembro e 1º de janeiro",
};

export default function LandingPage() {
  const seasonalList = [SEASONAL_EVENTS.christmas, SEASONAL_EVENTS["new-year"]];

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-20 overflow-x-clip px-4 pb-20 pt-10 sm:gap-24 sm:px-6 lg:pt-14">
      {/* HERO */}
      <section aria-labelledby="hero-heading" className="relative">
        {/* Pilha de folhas atrás do card principal, seguindo o DropStage. */}
        <div aria-hidden className="absolute inset-0 hidden sm:block">
          <div className="absolute inset-0 translate-x-3 translate-y-3 rotate-[1.5deg] border-4 border-ink bg-category-science shadow-brutal" />
          <div className="absolute inset-0 -translate-x-2 translate-y-2 rotate-[-1.5deg] border-4 border-ink bg-category-pop opacity-80" />
        </div>

        <div className="relative grid items-center gap-8 border-4 border-ink bg-category-history p-6 pt-9 shadow-brutal-lg motion-safe:animate-drop-in sm:p-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-10">
          {/* Fita adesiva decorativa */}
          <div
            aria-hidden
            className="absolute -top-4 left-1/2 h-8 w-32 -translate-x-1/2 rotate-[-3deg] border-2 border-ink/20 bg-white/80"
          />

          <div className="flex flex-col items-start">
            <span className="inline-flex -rotate-1 items-center gap-2 border-[3px] border-ink bg-white px-3 py-1 font-display text-xs font-bold uppercase tracking-wider shadow-brutal-sm">
              <Clock aria-hidden className="size-4" strokeWidth={2.5} />
              Novo drop todo dia às 06:00 BRT
            </span>

            <h1
              id="hero-heading"
              className="mt-5 font-display text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl lg:text-[3.25rem]"
            >
              <span className="box-decoration-clone bg-white px-2">1% mais inteligente todo dia</span>, em 30 segundos, sem criar conta.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink/90 sm:text-lg">
              O <strong>{SITE_NAME}</strong> entrega uma curiosidade surpreendente por dia sobre ciência, história, natureza, cultura pop e tecnologia — sem feed infinito, sem cadastro e com mascotes que reagem ao que você lê.
            </p>

            <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
              <Link
                href="/"
                className="btn-brutal inline-flex items-center justify-center gap-2 bg-ink px-6 py-3.5 font-display text-base font-bold uppercase text-cream"
              >
                Ler o drop de hoje
                <ArrowRight aria-hidden className="size-5" strokeWidth={2.5} />
              </Link>
              <a
                href="#como-funciona"
                className="btn-brutal inline-flex items-center justify-center gap-2 bg-white px-5 py-3.5 font-display text-sm font-bold uppercase"
              >
                Como funciona
              </a>
            </div>
          </div>

          <div className="relative mx-auto flex w-full max-w-[260px] flex-col items-center justify-center sm:max-w-[280px]">
            <div
              aria-hidden
              className="relative -mb-3 self-end -rotate-3 border-[3px] border-ink bg-white px-3 py-1.5 font-display text-sm font-bold shadow-brutal-sm motion-safe:animate-pop-in"
            >
              30 seg por dia!
              <span className="absolute -bottom-2 left-5 size-3.5 rotate-45 border-b-[3px] border-r-[3px] border-ink bg-white" />
            </div>
            <div className="relative aspect-square w-52 motion-safe:animate-float sm:w-60">
              <Image
                src="/mascots/cerebro/cerebro-05-acenando.png"
                alt="Mascote Cérebro do Drop.QI acenando"
                fill
                priority
                sizes="(min-width: 640px) 240px, 208px"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section id="como-funciona" aria-labelledby="how-heading" className="scroll-mt-8">
        <div className="mb-10">
          <span className="inline-block -rotate-2 border-[3px] border-ink bg-category-science px-3 py-1 font-display text-xs font-bold uppercase tracking-wider shadow-brutal-sm">
            Simples de propósito
          </span>
          <h2 id="how-heading" className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Como funciona
          </h2>
          <p className="mt-2 max-w-xl text-ink/75">
            Micro-learning sem fricção: abra, aprenda algo memorável e siga o seu dia.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {HOW_IT_WORKS.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.step}
                className="group flex flex-col border-4 border-ink bg-white p-6 shadow-brutal motion-safe:transition-[transform,box-shadow] motion-safe:duration-150 hover:-translate-y-1 hover:shadow-brutal-lg"
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`inline-flex size-11 items-center justify-center border-[3px] border-ink shadow-brutal-sm motion-safe:transition-transform motion-safe:duration-150 group-hover:-rotate-6 group-hover:scale-105 ${item.color}`}
                  >
                    <Icon aria-hidden className="size-5" strokeWidth={2.5} />
                  </span>
                  <span className="font-display text-2xl font-bold tracking-tight text-ink/30">
                    {item.step}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold leading-snug">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink/80 sm:text-base">{item.description}</p>
              </article>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-[3px] border-ink bg-white/80 px-4 py-3 text-sm font-medium shadow-brutal-sm">
          <Share2 aria-hidden className="size-4 shrink-0" strokeWidth={2.5} />
          <span>
            Dica: ao salvar um drop no <strong>Cofre</strong> ou compartilhar com amigos, os mascotes comemoram na hora!
          </span>
        </div>
      </section>

      {/* CATEGORIAS & MASCOTES */}
      <section id="categorias" aria-labelledby="categories-heading" className="scroll-mt-8">
        <div className="mb-10">
          <span className="inline-block -rotate-2 border-[3px] border-ink bg-category-nature px-3 py-1 font-display text-xs font-bold uppercase tracking-wider shadow-brutal-sm">
            5 mundos + 10 mascotes
          </span>
          <h2 id="categories-heading" className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Categorias &amp; Mascotes
          </h2>
          <p className="mt-2 max-w-2xl text-ink/75">
            Cada dia traz uma das 5 categorias rotativas com paleta própria, bordão e uma dupla de mascotes que acompanha sua leitura.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {CATEGORY_ORDER.map((categoryId, index) => {
            const theme = CATEGORY_THEMES[categoryId];
            const ThemeIcon = theme.icon;
            const [firstMascot, secondMascot] = theme.mascots;
            const isLastOdd = index === CATEGORY_ORDER.length - 1;

            return (
              <article
                key={categoryId}
                style={{ backgroundColor: theme.color }}
                className={`group relative flex flex-col justify-between overflow-hidden border-4 border-ink p-6 shadow-brutal motion-safe:transition-[transform,box-shadow] motion-safe:duration-150 hover:-translate-y-1 hover:shadow-brutal-lg ${
                  isLastOdd ? "md:col-span-2" : ""
                }`}
              >
                {/* Ícone gigante em marca d'água no fundo, igual ao DropCard. */}
                <ThemeIcon
                  aria-hidden
                  className="pointer-events-none absolute -bottom-10 -right-8 size-48 -rotate-12 opacity-[0.13] motion-safe:transition-transform motion-safe:duration-300 group-hover:rotate-0 group-hover:scale-105"
                  strokeWidth={1.5}
                />

                <div className="relative">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 border-[3px] border-ink bg-white px-3 py-1 font-display text-xs font-bold uppercase tracking-wide shadow-brutal-sm">
                      <ThemeIcon aria-hidden className="size-4" strokeWidth={2.5} />
                      {theme.name}
                    </span>
                    <span className="-rotate-2 border-[3px] border-ink bg-ink px-2.5 py-1 font-display text-xs font-bold text-cream motion-safe:transition-transform motion-safe:duration-150 group-hover:rotate-1">
                      “{theme.catchphrase}”
                    </span>
                  </div>

                  <p className="mt-4 max-w-2xl text-base font-medium leading-relaxed text-ink">
                    {CATEGORY_DESCRIPTIONS[categoryId]}
                  </p>
                </div>

                <div className="relative mt-6 flex flex-wrap items-end justify-between gap-4 border-t-[3px] border-ink/20 pt-4">
                  <div className="flex items-end gap-3">
                    <MascotFigure mascot={firstMascot} pose="idle" animation="motion-safe:animate-float" />
                    <MascotFigure mascot={secondMascot} pose="action" animation="motion-safe:animate-float-delayed" />
                  </div>
                  <span className="border-[3px] border-ink bg-white px-3 py-1 font-display text-xs font-bold uppercase tracking-wide shadow-brutal-sm">
                    {firstMascot.name} &amp; {secondMascot.name}
                  </span>
                </div>
              </article>
            );
          })}
        </div>

        {/* CARD TEASER: EDIÇÕES SAZONAIS */}
        <article className="relative mt-8 overflow-hidden border-4 border-ink bg-white p-6 shadow-brutal-lg sm:p-8">
          <div
            aria-hidden
            className="absolute inset-x-0 top-0 h-2.5 border-b-[3px] border-ink"
            style={{ backgroundImage: SEASONAL_EVENTS.christmas.calendarTile?.backgroundImage }}
          />

          <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex -rotate-1 items-center gap-1.5 border-[3px] border-ink bg-ink px-3 py-1 font-display text-xs font-bold uppercase tracking-wider text-cream shadow-brutal-sm">
              <Wand2 aria-hidden className="size-4" strokeWidth={2.5} />
              Edições Sazonais
            </span>
            <span className="font-display text-xs font-bold uppercase tracking-wider text-ink/60">
              Temas, efeitos e mascotes especiais
            </span>
          </div>

          <h3 className="mt-4 font-display text-2xl font-bold tracking-tight sm:text-3xl">
            Datas festivas ganham palco exclusivo
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/80 sm:text-base">
            No Natal e no Ano Novo, o {SITE_NAME} veste roupa de festa: curiosidades temáticas, efeitos de neve e fogos de artifício, dias destacados no Calendário e duplas de mascotes que só aparecem nessas janelas.
          </p>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {seasonalList.map((event) => {
              const EventIcon = event.icon;
              const [m1, m2] = event.mascots;
              return (
                <div
                  key={event.id}
                  style={{ backgroundColor: event.color }}
                  className="relative flex flex-col justify-between overflow-hidden border-[3px] border-ink p-5 shadow-brutal-sm motion-safe:transition-[transform,box-shadow] motion-safe:duration-150 hover:-translate-y-0.5 hover:shadow-brutal"
                >
                  {event.decorSymbol && (
                    <span
                      aria-hidden
                      className="pointer-events-none absolute bottom-3 right-3 font-display text-2xl opacity-30 motion-safe:animate-spin-slow"
                    >
                      {event.decorSymbol}
                    </span>
                  )}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 border-2 border-ink bg-white px-2.5 py-0.5 font-display text-xs font-bold uppercase">
                        <EventIcon aria-hidden className="size-3.5" strokeWidth={2.5} />
                        {event.name}
                      </span>
                      <span className="font-display text-xs font-bold uppercase">
                        {SEASONAL_DATES[event.id]}
                      </span>
                    </div>
                    <p className="mt-3 font-display text-sm font-bold">
                      “{event.catchphrase}”
                    </p>
                  </div>

                  <div className="relative mt-4 flex items-end justify-between gap-3">
                    <div className="flex items-end gap-2">
                      <MascotFigure mascot={m1} pose="idle" compact animation="motion-safe:animate-float" />
                      <MascotFigure mascot={m2} pose="celebrate" compact animation="motion-safe:animate-float-delayed" />
                    </div>
                    <span className="border-2 border-ink bg-white px-2.5 py-0.5 font-display text-[11px] font-bold uppercase">
                      {m1.name} &amp; {m2.name}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </article>
      </section>

      {/* CTA FINAL */}
      <section aria-labelledby="cta-heading">
        <div className="relative flex flex-col items-center justify-between gap-6 border-4 border-ink bg-white p-7 text-center shadow-brutal-lg sm:flex-row sm:p-10 sm:text-left">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:gap-6">
            <div className="relative aspect-square w-24 shrink-0 motion-safe:animate-breathe sm:w-28">
              <Image
                src="/mascots/cerebro/cerebro-04-comemorando.png"
                alt="Mascote Cérebro comemorando"
                fill
                sizes="112px"
                className="object-contain"
              />
            </div>
            <div>
              <span className="inline-block -rotate-2 border-[3px] border-ink bg-category-science px-2.5 py-0.5 font-display text-xs font-bold uppercase tracking-wider shadow-brutal-sm">
                Grátis e sem cadastro
              </span>
              <h2 id="cta-heading" className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                Pronto para ficar 1% mais inteligente hoje?
              </h2>
              <p className="mt-2 max-w-lg text-sm text-ink/75 sm:text-base">
                O drop de hoje já está esperando — ou abra o calendário para explorar as curiosidades do mês.
              </p>
            </div>
          </div>

          <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto">
            <Link
              href="/"
              className="btn-brutal inline-flex items-center justify-center gap-2 bg-category-history px-5 py-3 font-display text-sm font-bold uppercase"
            >
              Ler o drop de hoje
              <ArrowRight aria-hidden className="size-4" strokeWidth={2.5} />
            </Link>
            <Link
              href="/calendario"
              className="btn-brutal inline-flex items-center justify-center gap-2 bg-category-pop px-5 py-3 font-display text-sm font-bold uppercase"
            >
              <CalendarDays aria-hidden className="size-4" strokeWidth={2.5} />
              Explorar o calendário
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function MascotFigure({
  mascot,
  pose,
  compact = false,
  animation = "",
}: {
  mascot: Mascot;
  pose: MascotPose;
  compact?: boolean;
  animation?: "" | "motion-safe:animate-float" | "motion-safe:animate-float-delayed";
}) {
  const src = mascot.poses?.[pose];
  if (!src) return null;
  const flipped = mascot.flippedPoses?.includes(pose);

  return (
    <div className={`relative aspect-[3/4] shrink-0 ${compact ? "w-14 sm:w-16" : "w-16 sm:w-20"} ${animation}`}>
      <Image
        src={src}
        alt={`Mascote ${mascot.name}`}
        fill
        sizes={compact ? "64px" : "80px"}
        className={`object-contain ${flipped ? "-scale-x-100" : ""}`}
      />
    </div>
  );
}
