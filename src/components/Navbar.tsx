import { useEffect, useState } from "react";
import { navLinks, site } from "../config/site";
import { ActionButton, Button } from "./ui/Button";
import { CloseIcon, MenuIcon, PhoneIcon, SparkleIcon, WhatsAppIcon } from "./ui/Icons";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || menuOpen
          ? "border-b border-white/[0.07] bg-ink/92 backdrop-blur-xl"
          : "border-b border-transparent bg-gradient-to-b from-ink/80 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:h-24 lg:px-10">
        {/* Wordmark */}
        <a
          href="#home"
          className="group flex items-center gap-2.5"
          onClick={() => setMenuOpen(false)}
          aria-label={`${site.fullName} — back to top`}
        >
          <SparkleIcon className="h-5 w-5 text-gold transition-transform duration-500 group-hover:rotate-90" />
          <span className="font-display text-xl font-extrabold uppercase tracking-[0.18em] text-white lg:text-2xl">
            Astro<span className="text-gold">cutts</span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-9 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              data-active={active === link.id}
              className="nav-link text-[12px] font-semibold uppercase tracking-[0.22em] text-white/75 transition-colors duration-300 hover:text-white data-[active=true]:text-gold"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button
            href="#book"
            variant="gold"
            className="!px-4 !py-2.5 !text-[10px] sm:!px-6 sm:!py-3.5 sm:!text-[11px] md:!text-xs"
            onClick={() => setMenuOpen(false)}
          >
            Book Now
          </Button>

          {/* Mobile toggle */}
          <ActionButton
            variant="ghost"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="!p-2.5 text-white lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </ActionButton>
        </div>
      </div>

      {/* Mobile overlay menu */}
      <div
        className={`fixed inset-0 top-20 z-40 overflow-y-auto bg-ink/98 backdrop-blur-2xl transition-[opacity,visibility] duration-500 lg:hidden ${
          menuOpen ? "menu-open visible opacity-100" : "invisible opacity-0"
        }`}
        aria-hidden={!menuOpen}
      >
        <nav className="flex flex-col px-6 pt-10 pb-16" aria-label="Mobile">
          {navLinks.map((link, index) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setMenuOpen(false)}
              tabIndex={menuOpen ? 0 : -1}
              className="menu-item border-b border-white/[0.06] py-5 font-display text-3xl font-bold uppercase tracking-wide text-white/90 transition-colors hover:text-gold"
              style={{ transitionDelay: `${80 + index * 70}ms` }}
            >
              <span className="mr-4 text-sm text-gold/60">0{index + 1}</span>
              {link.label}
            </a>
          ))}
          <a
            href="#book"
            onClick={() => setMenuOpen(false)}
            tabIndex={menuOpen ? 0 : -1}
            className="menu-item mt-8 inline-flex items-center justify-center rounded-full bg-gold px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] text-ink"
            style={{ transitionDelay: `${80 + navLinks.length * 70}ms` }}
          >
            Book an Appointment
          </a>

          <div
            className="menu-item mt-10 space-y-4"
            style={{ transitionDelay: `${80 + (navLinks.length + 1) * 70}ms` }}
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-gold/70">
              Contact
            </p>
            <a
              href={`tel:${site.phone.tel}`}
              tabIndex={menuOpen ? 0 : -1}
              className="flex items-center gap-3 text-mist transition-colors hover:text-white"
            >
              <PhoneIcon className="h-4 w-4 text-gold" />
              {site.phone.display}
            </a>
            <a
              href={`https://wa.me/${site.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={menuOpen ? 0 : -1}
              className="flex items-center gap-3 text-mist transition-colors hover:text-white"
            >
              <WhatsAppIcon className="h-4 w-4 text-gold" />
              Chat on WhatsApp
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
