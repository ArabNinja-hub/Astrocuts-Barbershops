import { services, type Service } from "../../config/site";
import { ActionButton } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { PlaceholderChip } from "../ui/PlaceholderChip";
import {
  ArrowRightIcon,
  ClipperIcon,
  CombIcon,
  ComboIcon,
  KidsIcon,
  RazorIcon,
  ScissorsIcon,
} from "../ui/Icons";

const icons = {
  scissors: ScissorsIcon,
  clipper: ClipperIcon,
  razor: RazorIcon,
  combo: ComboIcon,
  kids: KidsIcon,
  comb: CombIcon,
} as const;

function ServiceCard({
  service,
  index,
  onBook,
}: {
  service: Service;
  index: number;
  onBook: (serviceId: string) => void;
}) {
  const Icon = icons[service.icon];
  return (
    <Reveal delay={(index % 3) * 110} className="h-full">
      <article className="group relative flex h-full flex-col overflow-hidden border border-white/[0.07] bg-charcoal transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/30 hover:shadow-[0_28px_60px_-24px_rgba(0,0,0,0.8)]">
        {/* Gold top edge sweep */}
        <div
          className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-gold via-gold-light to-gold transition-transform duration-700 group-hover:scale-x-100"
          aria-hidden
        />
        {/* Corner glow */}
        <div
          className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gold/[0.07] opacity-0 blur-2xl transition-opacity duration-700 group-hover:opacity-100"
          aria-hidden
        />

        <div className="flex flex-1 flex-col p-8 lg:p-9">
          <div className="flex items-start justify-between">
            <span className="font-display text-sm font-bold text-gold/40 tracking-[0.2em]">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] text-gold transition-all duration-500 group-hover:border-gold/40 group-hover:bg-gold group-hover:text-ink">
              <Icon className="h-5 w-5" />
            </div>
          </div>

          <h3 className="mt-7 font-display text-xl font-bold uppercase tracking-[0.08em] text-white lg:text-2xl">
            {service.name}
          </h3>
          <p className="mt-3.5 flex-1 text-sm leading-relaxed text-mist">
            {service.description}
          </p>

          <div className="mt-8 flex items-end justify-between gap-4 border-t border-white/[0.07] pt-6">
            <div>
              <p className="font-display text-3xl font-extrabold text-gold">
                <span className="text-lg font-semibold align-top text-gold/70">
                  demo&nbsp;
                </span>
                ${service.price}
              </p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/35">
                Indicative placeholder price
              </p>
            </div>
            <ActionButton
              variant="outline"
              className="!px-5 !py-3"
              onClick={() => onBook(service.id)}
              aria-label={`Book ${service.name}`}
            >
              Book
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </ActionButton>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function Services({ onBook }: { onBook: (serviceId: string) => void }) {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-charcoal py-24 lg:py-32"
    >
      {/* Ambient background */}
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(201,164,92,0.07),transparent_55%)]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Services & Pricing"
            title={
              <>
                Crafted Cuts,
                <br className="hidden sm:block" /> Honest
              </>
            }
            accent="Pricing."
            description="Every service follows the same standard — consultation, precision work and a finish worth showing off. Prices below are indicative demo placeholders, ready for your real menu."
          />
          <Reveal delay={160}>
            <div className="flex flex-col items-start gap-4 lg:items-end">
              <PlaceholderChip text="Demo prices — edit in config/site.ts" />
              <p className="max-w-xs text-sm leading-relaxed text-white/45 lg:text-right">
                Not sure what suits you? Book a slot and we'll talk it through in
                the chair.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {services.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
              onBook={onBook}
            />
          ))}
        </div>

        {/* CTA band */}
        <Reveal delay={120}>
          <div className="mt-20 flex flex-col items-center gap-8 rounded-3xl border border-gold/20 bg-gradient-to-br from-gold/[0.1] via-transparent to-transparent px-8 py-14 text-center lg:px-16">
            <h3 className="font-display text-3xl font-extrabold uppercase leading-tight sm:text-4xl">
              Ready for the chair?
            </h3>
            <p className="max-w-xl text-base leading-relaxed text-mist">
              Appointments are enquiry-based — send your preferred time and we'll
              confirm availability personally.
            </p>
            <ActionButton
              variant="gold"
              size="lg"
              onClick={() => onBook(services[0].id)}
            >
              Book an Appointment
              <ArrowRightIcon className="h-4 w-4" />
            </ActionButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
