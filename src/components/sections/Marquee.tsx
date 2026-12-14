const words = [
  "Precision",
  "Craftsmanship",
  "Skin Fades",
  "Beard Sculpting",
  "Classic Cuts",
  "Hot Towel Finish",
  "The AstroCutts Standard",
];

function Group({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden}>
      {words.map((word) => (
        <span key={word} className="flex items-center">
          <span className="px-8 font-display text-2xl font-bold uppercase tracking-[0.14em] text-white/12 lg:text-3xl">
            {word}
          </span>
          <span className="text-gold/40">✦</span>
        </span>
      ))}
    </div>
  );
}

export function Marquee() {
  return (
    <div className="marquee-wrap relative overflow-hidden border-y border-white/[0.06] bg-charcoal py-6">
      <div className="marquee-track">
        <Group />
        <Group hidden />
      </div>
    </div>
  );
}
