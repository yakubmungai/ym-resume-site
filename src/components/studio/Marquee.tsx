/**
 * Infinite text marquee. The track holds two identical halves and a CSS
 * keyframe animation translates it -50% — compositor-only, no JS per frame.
 * Decorative: hidden from assistive tech, disabled under reduced motion (CSS).
 */
export function Marquee({ text }: { text: string }) {
  const chunk = `${text} · `;
  return (
    <div className="relative border-y border-white/10 py-5 md:py-8 overflow-hidden select-none" aria-hidden="true">
      <div className="studio-marquee-track flex whitespace-nowrap w-max">
        {[0, 1].map((i) => (
          <span
            key={i}
            className="font-display font-bold uppercase tracking-tight text-2xl md:text-4xl text-white/[0.14]"
          >
            {chunk.repeat(3)}
          </span>
        ))}
      </div>
    </div>
  );
}
