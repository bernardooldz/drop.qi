import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE_NAME, SITE_REPO_URL, SITE_TAGLINE } from "@/lib/site";

const FOOTER_LINKS = [
  { href: "/", label: "Início" },
  { href: "/calendario", label: "Calendário" },
  { href: "/cofre", label: "Cofre" },
  { href: "/landingpage", label: "Conheça o Drop.QI" },
] as const;

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t-2 border-ink/15 bg-white/45 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.85)] backdrop-blur-md backdrop-saturate-150">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center justify-between gap-2 px-4 py-2.5 text-xs text-ink/70 sm:flex-row sm:px-6">
        <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 sm:justify-start">
          <Link href="/" aria-label={`${SITE_NAME}, início`} className="shrink-0 transition-transform hover:-rotate-2">
            <Image
              src="/logo/drop-qi-horizontal-sem-slogan.png"
              alt={SITE_NAME}
              width={769}
              height={308}
              sizes="64px"
              className="h-auto w-16"
            />
          </Link>
          <span aria-hidden className="text-ink/30">
            |
          </span>
          <p>
            © {year} Bernardo Diniz · {SITE_TAGLINE}
          </p>
        </div>

        <nav aria-label="Links do rodapé" className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5">
          {FOOTER_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-medium underline-offset-4 transition-colors hover:text-ink hover:underline"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={SITE_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 font-medium underline-offset-4 transition-colors hover:text-ink hover:underline"
          >
            GitHub
            <ArrowUpRight aria-hidden className="size-3.5" strokeWidth={2} />
          </a>
        </nav>
      </div>
    </footer>
  );
}
