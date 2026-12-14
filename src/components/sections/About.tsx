import { Reveal } from "../ui/Reveal";
import { SmartImage } from "../ui/SmartImage";
import { PlaceholderChip } from "../ui/PlaceholderChip";
import { ClockIcon, SparkleIcon, StarIcon } from "../ui/Icons";
import { assetUrl } from "../../config/site";

const pillars = [
  {
    icon: SparkleIcon,
    title: "Precision Craft",
    text: "Every cut is measured, blended and finished by hand — no rushing the chair.",
  },
  {
    icon: StarIcon,
    title: "Premium Care",
    text: "Quality products, hot towels and a consultation before the clippers ever switch on.",
  },
  {
    icon: ClockIcon,
    title: "The Full Experience",
    text: "A calm, considered space where the visit feels as good as the result looks.",
  },
];

export function About() {

  return (
    <section id="about" className="relative overflow-hidden bg-ink py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Editorial image stack */}
          <Reveal className="relative">
            <div className="relative">
              {/* Gold frame offset */}
              <div
                className="absolute -inset-3 rounded-sm border border-gold/25 sm:-inset-5"
                aria-hidden
              />
              <div className="relative overflow-hidden bg-charcoal">
                <SmartImage
                  src={assetUrl("images/about-main.jpg")}
                  alt="Barber performing a precise fade haircut with clippers"
                  className="h-[480px] w-full object-cover object-center sm:h-[580px] lg:h-[640px]"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
              </div>

              {/* Detail image overlap */}
              <div className="absolute -bottom-10 right-4 hidden w-52 border-4 border-ink bg-charcoal shadow-2xl sm:block lg:-right-6 lg:w-60">
                <SmartImage
                  src={assetUrl("images/about-detail.jpg")}
                  alt="Professional barber tools laid out on dark slate"
                  className="h-40 w-full object-cover lg:h-44"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            {/* Experience badge */}
            <div className="mt-12 inline-flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-charcoal px-6 py-4 sm:mt-14">
              <SparkleIcon className="h-5 w-5 text-gold" />
              <div>
                <p className="font-display text-sm font-bold uppercase tracking-[0.16em] text-white">
                  The AstroCutts Standard
                </p>
                <p className="mt-1 text-xs text-mist">
                  Craft in every detail — from consultation to hot towel finish.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Story */}
          <div>
            <Reveal>
              <div className="flex items-center gap-3">
                <SparkleIcon className="h-3.5 w-3.5 text-gold" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-gold">
                  Our Story
                </p>
              </div>
              <h2 className="mt-6 font-display text-4xl leading-[1.04] font-extrabold uppercase sm:text-5xl lg:text-[3.4rem]">
                Precision Is Not <br className="hidden sm:block" />
                a Service.{" "}
                <span className="text-shimmer">It's Our Standard.</span>
              </h2>
            </Reveal>

            <Reveal delay={120}>
              <div className="mt-8 space-y-5 text-base leading-[1.85] text-mist sm:text-lg">
                <p>
                  AstroCutts exists for one reason — to make every visit feel as
                  considered as the cut itself. We treat barbering as a craft:
                  measured, deliberate and personal. Nothing here is rushed, and
                  nothing is left to chance.
                </p>
                <p>
                  It starts with a real consultation — your hair, your face
                  shape, how you actually wear it day to day. It ends with a
                  finish so clean you'll feel the difference the moment you walk
                  out of the door. In between? Sharp lines, seamless blends and a
                  space built to switch off in.
                </p>
                <p>
                  More than a haircut. It's a statement — and we make sure it's
                  yours.
                </p>
              </div>
            </Reveal>

            {/* Pillars */}
            <div className="mt-10 space-y-6">
              {pillars.map((pillar, index) => (
                <Reveal key={pillar.title} delay={180 + index * 110}>
                  <div className="group flex gap-5 rounded-2xl border border-white/[0.06] bg-charcoal/60 p-5 transition-colors duration-500 hover:border-gold/25">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/[0.08] text-gold transition-colors duration-500 group-hover:bg-gold group-hover:text-ink">
                      <pillar.icon className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold uppercase tracking-[0.12em] text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-mist">
                        {pillar.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={520}>
              <div className="mt-8">
                <PlaceholderChip text="Brand story is demo copy — edit freely" />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
