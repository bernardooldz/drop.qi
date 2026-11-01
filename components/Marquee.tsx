const PHRASES = ["1% mais inteligente todo dia", "um drop por dia", "curiosidade gerada por IA", "volte amanhã"];

export function Marquee() {
  // Frases repetidas para cada cópia ser mais larga que telas grandes.
  const items = [...PHRASES, ...PHRASES];

  return (
    <div aria-hidden className="overflow-hidden border-b-4 border-ink bg-ink py-2 text-cream">
      <div className="flex w-max motion-safe:animate-marquee">
        {/* Duas cópias idênticas: a animação desloca -50% e o loop fecha sem emenda. */}
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0">
            {items.map((phrase, i) => (
              <span key={i} className="flex items-center font-display text-sm font-bold uppercase tracking-wider">
                <span className="px-4">{phrase}</span>
                <span className="text-category-history">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
