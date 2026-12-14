import { useEffect, useState } from "react";
import { Button } from "../ui/Button";
import { SmartImage } from "../ui/SmartImage";
import { ArrowRightIcon, SparkleIcon } from "../ui/Icons";
import { assetUrl, site } from "../../config/site";

const heroTags = ["Skin Fades", "Beard Sculpting", "Classic Cuts", "Hot Towel Shaves"];

export function Hero() {
  // Mount flag so the entrance fade actually transitions in.
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const id = window.setTimeout(() => setReady(true), 80);
    return () => window.clearTimeout(id);
  }, []);
  const show = ready ? "is-visible" : "";

  return (
    <section
      id="home"
      className="grain relative flex min-h-[100svh] flex-col justify-end overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <SmartImage
          src={assetUrl("images/hero.jpg")}
          alt="Moody interior of a premium barbershop with warm gold lighting and a leather barber chair"
          className="kenburns h-full w-full object-cover object-[70%_center]"
          fetchPriority="high"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-ink/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-ink/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-36 pb-28 sm:px-8 lg:px-10 lg:pb-32">
        <div className="max-w-4xl">
          <div className={`reveal ${show} flex items-center gap-3`}>
            <span className="h-px w-10 bg-gold" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-gold">
              {site.fullName} · Premium Grooming
            </p>
          </div>

          <h1 className="mt-7 font-display text-[clamp(2.35rem,8.5vw,7rem)] leading-[0.94] font-extrabold uppercase">
            <span
              className={`reveal ${show} block text-white`}
              style={{ transitionDelay: "120ms" }}
            >
              More Than a Haircut.
            </span>
            <span
              className={`reveal ${show} mt-2 block text-shimmer`}
              style={{ transitionDelay: "260ms" }}
            >
              It's a Statement.
            </span>
          </h1>

          <p
            className={`reveal ${show} mt-8 max-w-2xl text-lg leading-relaxed text-mist sm:text-xl`}
            style={{ transitionDelay: "380ms" }}
          >
            AstroCutts is where craftsmanship meets confidence — precision cuts,
            sculpted beards and a grooming experience designed down to the last
            detail.
          </p>

          <div
            className={`reveal ${show} mt-10 flex flex-col gap-4 sm:flex-row sm:items-center`}
            style={{ transitionDelay: "500ms" }}
          >
            <Button href="#book" variant="gold" size="lg">
              Book an Appointment
              <ArrowRightIcon className="h-4 w-4" />
            </Button>
            <Button href="#services" variant="outline" size="lg">
              Explore Our Services
            </Button>
          </div>

          {/* Service tags */}
          <ul
            className={`reveal ${show} mt-12 flex flex-wrap items-center gap-x-6 gap-y-3`}
            style={{ transitionDelay: "620ms" }}
            aria-label="Specialities"
          >
            {heroTags.map((tag) => (
              <li key={tag} className="flex items-center gap-2.5">
                <SparkleIcon className="h-2.5 w-2.5 text-gold" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/60">
                  {tag}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 transition-opacity hover:opacity-100 md:flex"
        aria-label="Scroll to about section"
      >
        <div className="flex h-12 w-7 items-start justify-center rounded-full border border-white/25 p-2">
          <div className="scroll-dot h-2 w-1 rounded-full bg-gold" />
        </div>
        <span className="text-[9px] font-semibold uppercase tracking-[0.32em] text-white/50">
          Scroll
        </span>
      </a>
    </section>
  );
}
