import { site } from "../../config/site";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { PlaceholderChip } from "../ui/PlaceholderChip";
import { Button } from "../ui/Button";
import {
  ClockIcon,
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  TikTokIcon,
  WhatsAppIcon,
  XIcon,
} from "../ui/Icons";

const socialIcons: Record<string, typeof InstagramIcon> = {
  Instagram: InstagramIcon,
  TikTok: TikTokIcon,
  Facebook: FacebookIcon,
  X: XIcon,
};

function MapPlaceholder() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/[0.08]">
      {/* Stylised map placeholder */}
      <div className="map-grid relative aspect-[4/3] w-full lg:aspect-[5/4]">
        {/* Decorative routes */}
        <svg
          className="absolute inset-0 h-full w-full opacity-60"
          viewBox="0 0 500 400"
          fill="none"
          aria-hidden
        >
          <path
            d="M-20 260 C 120 220, 180 320, 320 260 S 460 180, 540 210"
            stroke="rgba(201,164,92,0.35)"
            strokeWidth="2"
            strokeDasharray="8 10"
          />
          <path
            d="M60 -20 C 100 120, 260 140, 300 280 S 340 420, 380 460"
            stroke="rgba(201,164,92,0.22)"
            strokeWidth="2"
            strokeDasharray="8 10"
          />
          <circle cx="320" cy="260" r="46" stroke="rgba(201,164,92,0.25)" strokeWidth="1.5" />
          <circle cx="320" cy="260" r="80" stroke="rgba(201,164,92,0.15)" strokeWidth="1.5" />
        </svg>

        {/* Pin */}
        <div className="absolute top-[58%] left-[62%] -translate-x-1/2 -translate-y-full">
          <div className="flex flex-col items-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-gold bg-ink shadow-[0_18px_40px_-12px_rgba(201,164,92,0.5)]">
              <MapPinIcon className="h-6 w-6 text-gold" />
            </div>
            <div className="h-3 w-3 -translate-y-1 rotate-45 border-r-2 border-b-2 border-gold bg-ink" />
            <div className="mt-1 h-2 w-12 rounded-full bg-gold/25 blur-[3px]" />
          </div>
        </div>

        {/* Label */}
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
          <div className="rounded-2xl border border-white/[0.1] bg-ink/85 p-5 backdrop-blur-sm">
            <div className="flex flex-wrap items-center gap-3">
              <MapPinIcon className="h-4.5 w-4.5 text-gold" />
              <p className="font-display text-sm font-bold uppercase tracking-[0.14em] text-white">
                Google Maps Integration Placeholder
              </p>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-mist">
              Drop the shop's Google Maps embed (iframe) in place of this block —
              see the README for instructions. Address shown across this section
              is an editable placeholder.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Contact() {
  return (
    <section id="contact" className="relative bg-charcoal py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Location & Contact"
          title={
            <>
              Find
            </>
          }
          accent="The Chair."
          description="Everything you need to reach us or walk in — with placeholder details ready to swap for the shop's real information."
          align="center"
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-2 lg:gap-10">
          {/* Map + address */}
          <div className="flex flex-col gap-8">
            <Reveal>
              <MapPlaceholder />
            </Reveal>

            <Reveal delay={120}>
              <div className="rounded-3xl border border-white/[0.08] bg-graphite p-8">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-display text-lg font-bold uppercase tracking-[0.12em] text-white">
                    The Address
                  </h3>
                  <PlaceholderChip />
                </div>
                <p className="mt-5 text-lg leading-relaxed text-mist">
                  {site.address.line1}
                  <br />
                  {site.address.line2}
                  <br />
                  {site.address.city}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Contact cards + hours */}
          <div className="flex flex-col gap-8">
            <Reveal delay={60}>
              <div className="grid gap-4 sm:grid-cols-2">
                {/* Phone */}
                <a
                  href={`tel:${site.phone.tel}`}
                  className="group rounded-2xl border border-white/[0.08] bg-graphite p-6 transition-all duration-500 hover:-translate-y-1 hover:border-gold/40"
                >
                  <PhoneIcon className="h-5 w-5 text-gold" />
                  <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-white/45">
                    Call Us
                  </p>
                  <p className="mt-1.5 font-display text-base font-bold text-white transition-colors group-hover:text-gold">
                    {site.phone.display}
                  </p>
                  <div className="mt-3">
                    <PlaceholderChip text="Placeholder number" />
                  </div>
                </a>

                {/* WhatsApp */}
                <a
                  href={`https://wa.me/${site.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl border border-white/[0.08] bg-graphite p-6 transition-all duration-500 hover:-translate-y-1 hover:border-gold/40"
                >
                  <WhatsAppIcon className="h-5 w-5 text-gold" />
                  <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-white/45">
                    WhatsApp
                  </p>
                  <p className="mt-1.5 font-display text-base font-bold text-white transition-colors group-hover:text-gold">
                    Chat with the shop
                  </p>
                  <div className="mt-3">
                    <PlaceholderChip text="Placeholder number" />
                  </div>
                </a>

                {/* Email */}
                <a
                  href={`mailto:${site.email}`}
                  className="group rounded-2xl border border-white/[0.08] bg-graphite p-6 transition-all duration-500 hover:-translate-y-1 hover:border-gold/40"
                >
                  <MailIcon className="h-5 w-5 text-gold" />
                  <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-white/45">
                    Email
                  </p>
                  <p className="mt-1.5 font-display text-base font-bold break-all text-white transition-colors group-hover:text-gold">
                    {site.email}
                  </p>
                  <div className="mt-3">
                    <PlaceholderChip text="Placeholder inbox" />
                  </div>
                </a>

                {/* Book */}
                <div className="rounded-2xl border border-gold/25 bg-gold/[0.07] p-6">
                  <h3 className="font-display text-base font-bold uppercase tracking-[0.12em] text-white">
                    Ready when you are
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">
                    Send an appointment enquiry and we'll confirm personally.
                  </p>
                  <Button href="#book" variant="gold" className="mt-4 w-full">
                    Book Now
                  </Button>
                </div>
              </div>
            </Reveal>

            {/* Opening hours */}
            <Reveal delay={180}>
              <div className="rounded-3xl border border-white/[0.08] bg-graphite p-8">
                <div className="flex flex-wrap items-center gap-3">
                  <ClockIcon className="h-5 w-5 text-gold" />
                  <h3 className="font-display text-lg font-bold uppercase tracking-[0.12em] text-white">
                    Opening Hours
                  </h3>
                  <PlaceholderChip />
                </div>
                <dl className="mt-6 divide-y divide-white/[0.07]">
                  {site.hours.map((row) => (
                    <div
                      key={row.days}
                      className="flex items-center justify-between gap-4 py-4"
                    >
                      <dt className="text-sm font-medium text-white/80">{row.days}</dt>
                      <dd className="text-right text-sm tracking-wide text-mist">
                        {row.time}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-5 text-xs leading-relaxed text-white/40">
                  Opening hours above are editable placeholders — replace them in{" "}
                  <code className="text-gold/80">src/config/site.ts</code> with the
                  shop's real times.
                </p>
              </div>
            </Reveal>

            {/* Socials */}
            <Reveal delay={240}>
              <div className="rounded-3xl border border-white/[0.08] bg-graphite p-8">
                <div className="flex flex-wrap items-center justify-between gap-5">
                  <div>
                    <h3 className="font-display text-lg font-bold uppercase tracking-[0.12em] text-white">
                      Follow the Craft
                    </h3>
                    <p className="mt-2 text-sm text-mist">
                      Social links currently point to each platform — replace with
                      the real profiles.
                    </p>
                  </div>
                  <div className="flex gap-3">
                    {site.socials.map((social) => {
                      const Icon = socialIcons[social.name] ?? InstagramIcon;
                      return (
                        <a
                          key={social.name}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${site.fullName} on ${social.name} (placeholder link)`}
                          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-mist transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:text-gold"
                        >
                          <Icon className="h-4.5 w-4.5" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
