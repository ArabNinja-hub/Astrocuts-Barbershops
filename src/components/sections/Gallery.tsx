import { useMemo, useState } from "react";
import { gallery, assetUrl, type GalleryItem } from "../../config/site";
import { Reveal } from "../ui/Reveal";
import { SmartImage } from "../ui/SmartImage";
import { SectionHeading } from "../ui/SectionHeading";
import { PlaceholderChip } from "../ui/PlaceholderChip";

const categories = ["All", "Fades", "Classic", "Beard", "Styling"] as const;
type Category = (typeof categories)[number];

function GalleryCard({ item, index }: { item: GalleryItem; index: number }) {
  return (
    <Reveal delay={(index % 4) * 100}>
      <figure className="group relative overflow-hidden bg-graphite">
        <div className={`overflow-hidden ${item.ratio}`}>
          <SmartImage
            src={assetUrl(item.src)}
            alt={item.alt}
            className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
            loading="lazy"
            decoding="async"
          />
        </div>

        {/* Caption gradient — always visible on touch/small screens, hover-reveal on desktop */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/25 to-transparent opacity-100 transition-opacity duration-500 lg:opacity-0 lg:group-hover:opacity-100"
          aria-hidden
        />
        <figcaption className="absolute inset-x-0 bottom-0 p-4 opacity-100 transition-all duration-500 sm:p-6 lg:translate-y-4 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
          <p className="text-[9px] font-semibold uppercase tracking-[0.26em] text-gold sm:text-[10px]">
            {item.category}
          </p>
          <h3 className="mt-1.5 font-display text-base font-bold uppercase tracking-[0.06em] text-white sm:mt-2 sm:text-xl">
            {item.title}
          </h3>
        </figcaption>

        {/* Corner accent */}
        <div
          className="absolute top-4 right-4 hidden h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-ink/40 text-white opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:opacity-100 lg:flex"
          aria-hidden
        >
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
            <path d="M7 17L17 7M9 7h8v8" />
          </svg>
        </div>
      </figure>
    </Reveal>
  );
}

export function Gallery() {
  const [filter, setFilter] = useState<Category>("All");

  const filtered = useMemo(
    () => (filter === "All" ? gallery : gallery.filter((item) => item.category === filter)),
    [filter],
  );

  return (
    <section id="gallery" className="relative bg-ink py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Our Work"
            title={
              <>
                The Craft,
              </>
            }
            accent="Up Close."
            description="A look at the details — seamless fades, sharp lines and finishes built to last between visits."
          />

          {/* Filters */}
          <Reveal delay={160}>
            <div
              className="flex flex-wrap gap-2.5"
              role="group"
              aria-label="Filter gallery by style"
            >
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  aria-pressed={filter === category}
                  onClick={() => setFilter(category)}
                  className={`rounded-full border px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] transition-all duration-300 ${
                    filter === category
                      ? "border-gold bg-gold text-ink"
                      : "border-white/12 text-mist hover:border-gold/40 hover:text-gold"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Grid — two compact columns on phones, three on desktop */}
        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {filtered.map((item, index) => (
            <GalleryCard key={item.id} item={item} index={index} />
          ))}
        </div>

        <Reveal>
          <div className="mt-12 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-md text-sm leading-relaxed text-white/45">
              Demo imagery shown for layout purposes — replace with the shop's
              own portfolio photography for launch.
            </p>
            <PlaceholderChip text="Gallery images are demo assets" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
