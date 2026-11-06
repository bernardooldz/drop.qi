"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Share2 } from "lucide-react";
import type { DailyDrop } from "@/types/drop";

export function ShareButton({ drop }: { drop: DailyDrop }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function share() {
    const url = window.location.origin;
    const text = `${drop.title}\n\n${drop.content}\n\n💧 Drop.QI — 1% mais inteligente todo dia`;

    if (navigator.share) {
      try {
        await navigator.share({ title: drop.title, text, url });
      } catch {
        // Usuário cancelou a folha de compartilhamento: nada a fazer.
      }
      return;
    }

    try {
      await navigator.clipboard.writeText(`${text}\n${url}`);
    } catch {
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      type="button"
      onClick={share}
      className="btn-brutal inline-flex items-center justify-center gap-2 whitespace-nowrap bg-ink px-4 py-3 font-display text-sm font-bold uppercase text-cream sm:px-5 sm:text-base"
    >
      {copied ? (
        <Check aria-hidden className="size-5" strokeWidth={3} />
      ) : (
        <Share2 aria-hidden className="size-5" strokeWidth={2.5} />
      )}
      <span aria-live="polite">{copied ? "Copiado!" : "Compartilhar"}</span>
    </button>
  );
}
