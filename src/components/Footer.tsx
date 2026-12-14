import { navLinks, services, site } from "../config/site";
import { PlaceholderChip } from "./ui/PlaceholderChip";
import {
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  SparkleIcon,
  TikTokIcon,
  WhatsAppIcon,
  XIcon,
} from "./ui/Icons";

const socialIcons: Record<string, typeof InstagramIcon> = {
  Instagram: InstagramIcon,
  TikTok: TikTokIcon,
  Facebook: FacebookIcon,
  X: XIcon,
};

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/[0.07] bg-charcoal">
      <div className="mx-auto max-w-7xl px-5 pt-20 pb-32 sm:px-8 lg:px-10 lg:pb-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Brand */}
          <div className="lg:col-span-4">
            <a href="#home" className="inline-flex items-center gap-2.5">
              <SparkleIcon className="h-5 w-5 text-gold" />
              <span className="font-display text-2xl font-extrabold uppercase tracking-[0.18em] text-white">
                Astro<span className="text-gold">cutts</span>
              </span>
            </a>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-mist">
              Premium barbering built on precision, craftsmanship and a genuinely
              considered customer experience. More than a haircut — it's a
              statement.
            </p>
            <div className="mt-8 flex gap-3">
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
            <div className="mt-6">
              <PlaceholderChip text="Social links are placeholders" />
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.28em] text-gold">
              Explore
            </h3>
            <ul className="mt-6 space-y-3.5">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-sm text-mist transition-colors duration-300 hover:text-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#book"
                  className="text-sm text-mist transition-colors duration-300 hover:text-gold"
                >
                  Book an Appointment
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.28em] text-gold">
              Services
            </h3>
            <ul className="mt-6 space-y-3.5">
              {services.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-sm text-mist transition-colors duration-300 hover:text-gold"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.28em] text-gold">
              Visit & Contact
            </h3>
            <ul className="mt-6 space-y-5 text-sm">
              <li className="flex items-start gap-3.5">
                <MapPinIcon className="mt-0.5 h-4.5 w-4.5 shrink-0 text-gold" />
                <div>
                  <p className="leading-relaxed text-mist">
                    {site.address.line1}
                    <br />
                    {site.address.line2}
                    <br />
                    {site.address.city}
                  </p>
                  <PlaceholderChip className="mt-2" />
                </div>
              </li>
              <li>
                <a
                  href={`tel:${site.phone.tel}`}
                  className="flex items-center gap-3.5 text-mist transition-colors hover:text-gold"
                >
                  <PhoneIcon className="h-4.5 w-4.5 shrink-0 text-gold" />
                  {site.phone.display}
                </a>
                <PlaceholderChip className="ml-8 mt-2" text="Placeholder number" />
              </li>
              <li>
                <a
                  href={`https://wa.me/${site.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 text-mist transition-colors hover:text-gold"
                >
                  <WhatsAppIcon className="h-4.5 w-4.5 shrink-0 text-gold" />
                  WhatsApp us
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-3.5 text-mist transition-colors hover:text-gold"
                >
                  <MailIcon className="h-4.5 w-4.5 shrink-0 text-gold" />
                  {site.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col gap-6 border-t border-white/[0.07] pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-xs leading-relaxed text-white/40">
            © {year} {site.fullName}. All rights reserved.
          </p>
          <p className="max-w-xl text-xs leading-relaxed text-white/40">
            <span className="text-gold/80">Demonstration website.</span> Prices,
            contact details, opening hours and business information shown are
            editable placeholders — not real AstroCutts data.
          </p>
          <a
            href="#home"
            className="text-xs font-semibold uppercase tracking-[0.22em] text-white/50 transition-colors hover:text-gold"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
