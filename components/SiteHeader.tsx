import Image from "next/image";
import Link from "next/link";
import { Marquee } from "@/components/Marquee";
import { SiteHeaderNav } from "@/components/SiteHeaderNav";

export function SiteHeader() {
  return (
    <>
      <Marquee />
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 px-4 pt-5 sm:px-6 sm:pt-6">
        <Link href="/" aria-label="Drop.QI, início" className="transition-transform hover:-rotate-2">
          <Image
            src="/logo/drop-qi-horizontal-sem-slogan.png"
            alt="Drop.QI"
            width={769}
            height={308}
            priority
            sizes="(min-width: 640px) 192px, 128px"
            className="h-auto w-32 sm:w-48"
          />
        </Link>
        <SiteHeaderNav />
      </header>
    </>
  );
}
