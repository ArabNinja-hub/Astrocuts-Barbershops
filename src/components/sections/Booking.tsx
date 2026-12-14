import { useMemo, useState, type FormEvent } from "react";
import { buildWhatsAppLink, services, site, assetUrl } from "../../config/site";
import { ActionButton, Button } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { SmartImage } from "../ui/SmartImage";
import { SectionHeading } from "../ui/SectionHeading";
import { PlaceholderChip } from "../ui/PlaceholderChip";
import {
  CalendarIcon,
  CheckIcon,
  ChevronDownIcon,
  ClockIcon,
  PhoneIcon,
  SparkleIcon,
  WhatsAppIcon,
} from "../ui/Icons";

type FormErrors = Partial<Record<"name" | "phone" | "service" | "date" | "time", string>>;

/* 16px font size prevents iOS Safari from zooming into focused inputs */
const inputClasses =
  "w-full rounded-xl border border-white/[0.1] bg-graphite px-4 py-3.5 text-base text-white placeholder:text-white/30 transition-all duration-300 focus:border-gold/60 focus:bg-graphite focus:shadow-[0_0_0_4px_rgba(201,164,92,0.12)] focus:outline-none";

const labelClasses =
  "mb-2.5 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/60";

function ErrorMessage({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-xs font-medium text-danger">
      {message}
    </p>
  );
}

export function Booking({
  selectedService,
  onServiceChange,
}: {
  selectedService: string;
  onServiceChange: (serviceId: string) => void;
}) {
  const today = useMemo(() => new Date().toISOString().split("T")[0], []);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "ready">("idle");
  const [messagePreview, setMessagePreview] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (name.trim().length < 2) next.name = "Please enter your name.";
    if (!/^[+()\-.\s\d]{7,}$/.test(phone.trim()))
      next.phone = "Please enter a valid phone number.";
    if (!selectedService) next.service = "Please choose a service.";
    if (!date) next.date = "Please pick a preferred date.";
    else if (date < today) next.date = "Please choose today or a future date.";
    if (!time) next.time = "Please pick a preferred time.";
    return next;
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      // Focus the first invalid field for accessibility.
      const first = Object.keys(nextErrors)[0];
      document.getElementById(first)?.focus();
      return;
    }

    setStatus("sending");

    const service = services.find((s) => s.id === selectedService);
    const formattedDate = new Date(`${date}T00:00:00`).toLocaleDateString(undefined, {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    const message = [
      `Hi ${site.fullName}! I'd like to request an appointment.`,
      "",
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Service: ${service?.name ?? selectedService}`,
      `Preferred date: ${formattedDate}`,
      `Preferred time: ${time}`,
      "",
      "This is an enquiry from the website — please confirm availability. Thanks!",
    ].join("\n");

    const url = buildWhatsAppLink(message);
    setMessagePreview(message);
    setWhatsappUrl(url);

    // Give the button its loading state, then hand off to WhatsApp.
    window.setTimeout(() => {
      window.open(url, "_blank", "noopener,noreferrer");
      setStatus("ready");
    }, 650);
  }

  function resetForm() {
    setStatus("idle");
    setName("");
    setPhone("");
    setDate("");
    setTime("");
    onServiceChange("");
    setErrors({});
    document.getElementById("booking-form")?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  return (
    <section id="book" className="relative overflow-hidden bg-ink py-24 lg:py-32">
      {/* Ambient */}
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(201,164,92,0.08),transparent_50%)]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Book an Appointment"
          title={
            <>
              Reserve
            </>
          }
          accent="Your Seat."
          description="Tell us what you need and when suits you — the details are pre-filled straight into a WhatsApp message for the shop. Appointments are only confirmed once the team replies."
          align="center"
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-5 lg:gap-10">
          {/* Form */}
          <Reveal className="lg:col-span-3">
            <div
              id="booking-form"
              className="rounded-3xl border border-white/[0.08] bg-charcoal p-7 sm:p-10"
            >
              {status === "ready" ? (
                /* ---------- Success / hand-off panel ---------- */
                <div aria-live="polite">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gold text-ink">
                    <CheckIcon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-bold uppercase tracking-[0.06em] text-white sm:text-3xl">
                    Your enquiry is ready
                  </h3>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-mist sm:text-base">
                    WhatsApp should have opened in a new tab with your details
                    pre-filled. If it didn't, use the button below.{" "}
                    <strong className="font-semibold text-white/80">
                      This is an enquiry, not a confirmed booking
                    </strong>{" "}
                    — the shop will reply to confirm your slot.
                  </p>

                  <div className="mt-8 rounded-2xl border border-white/[0.08] bg-graphite p-5">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold">
                      Message preview
                    </p>
                    <pre className="mt-3 font-sans text-[13px] leading-relaxed whitespace-pre-wrap text-white/75">
                      {messagePreview}
                    </pre>
                  </div>

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <Button
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="gold"
                      size="lg"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      Open WhatsApp Again
                    </Button>
                    <ActionButton variant="outline" size="lg" onClick={resetForm}>
                      Edit My Details
                    </ActionButton>
                  </div>
                </div>
              ) : (
                /* ---------- Enquiry form ---------- */
                <form onSubmit={handleSubmit} noValidate>
                  <div className="flex flex-wrap items-center gap-3">
                    <SparkleIcon className="h-4 w-4 text-gold" />
                    <h3 className="font-display text-lg font-bold uppercase tracking-[0.12em] text-white">
                      Appointment Enquiry
                    </h3>
                    <PlaceholderChip text="No auto-confirmation" />
                  </div>

                  <div className="mt-8 grid gap-6 sm:grid-cols-2">
                    {/* Name */}
                    <div className="sm:col-span-1">
                      <label htmlFor="name" className={labelClasses}>
                        <span>Your Name</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="John Banda"
                        className={inputClasses}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "name-error" : undefined}
                        required
                      />
                      <ErrorMessage id="name-error" message={errors.name} />
                    </div>

                    {/* Phone */}
                    <div className="sm:col-span-1">
                      <label htmlFor="phone" className={labelClasses}>
                        <PhoneIcon className="h-3.5 w-3.5 text-gold/70" />
                        <span>Phone Number</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+260 9XX XXX XXX"
                        className={inputClasses}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? "phone-error" : undefined}
                        required
                      />
                      <ErrorMessage id="phone-error" message={errors.phone} />
                    </div>

                    {/* Service */}
                    <div className="sm:col-span-2">
                      <label htmlFor="service" className={labelClasses}>
                        <span>Preferred Service</span>
                      </label>
                      <div className="relative">
                        <select
                          id="service"
                          name="service"
                          className={`${inputClasses} cursor-pointer appearance-none pr-12`}
                          value={selectedService}
                          onChange={(e) => onServiceChange(e.target.value)}
                          aria-invalid={Boolean(errors.service)}
                          aria-describedby={errors.service ? "service-error" : undefined}
                          required
                        >
                          <option value="">Select a service…</option>
                          {services.map((service) => (
                            <option key={service.id} value={service.id}>
                              {service.name} — demo ${service.price}
                            </option>
                          ))}
                        </select>
                        <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-4 h-4.5 w-4.5 -translate-y-1/2 text-gold" />
                      </div>
                      <ErrorMessage id="service-error" message={errors.service} />
                    </div>

                    {/* Date */}
                    <div className="sm:col-span-1">
                      <label htmlFor="date" className={labelClasses}>
                        <CalendarIcon className="h-3.5 w-3.5 text-gold/70" />
                        <span>Preferred Date</span>
                      </label>
                      <input
                        id="date"
                        name="date"
                        type="date"
                        min={today}
                        className={inputClasses}
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        aria-invalid={Boolean(errors.date)}
                        aria-describedby={errors.date ? "date-error" : undefined}
                        required
                      />
                      <ErrorMessage id="date-error" message={errors.date} />
                    </div>

                    {/* Time */}
                    <div className="sm:col-span-1">
                      <label htmlFor="time" className={labelClasses}>
                        <ClockIcon className="h-3.5 w-3.5 text-gold/70" />
                        <span>Preferred Time</span>
                      </label>
                      <div className="relative">
                        <select
                          id="time"
                          name="time"
                          className={`${inputClasses} cursor-pointer appearance-none pr-12`}
                          value={time}
                          onChange={(e) => setTime(e.target.value)}
                          aria-invalid={Boolean(errors.time)}
                          aria-describedby={errors.time ? "time-error" : undefined}
                          required
                        >
                          <option value="">Select a time…</option>
                          {site.timeSlots.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                        <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-4 h-4.5 w-4.5 -translate-y-1/2 text-gold" />
                      </div>
                      <ErrorMessage id="time-error" message={errors.time} />
                    </div>
                  </div>

                  <div className="mt-6">
                    <PlaceholderChip text="Time slots are editable placeholders" />
                  </div>

                  <ActionButton
                    type="submit"
                    variant="gold"
                    size="lg"
                    className="mt-8 w-full disabled:cursor-wait disabled:opacity-70"
                    disabled={status === "sending"}
                  >
                    {status === "sending" ? (
                      <>
                        <svg
                          className="h-4 w-4 animate-spin-slow"
                          viewBox="0 0 24 24"
                          fill="none"
                          aria-hidden
                        >
                          <circle
                            cx="12"
                            cy="12"
                            r="9"
                            stroke="currentColor"
                            strokeOpacity="0.25"
                            strokeWidth="3"
                          />
                          <path
                            d="M21 12a9 9 0 0 0-9-9"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                          />
                        </svg>
                        Preparing Your Message…
                      </>
                    ) : (
                      <>
                        <WhatsAppIcon className="h-4 w-4" />
                        Send Enquiry via WhatsApp
                      </>
                    )}
                  </ActionButton>

                  <p className="mt-5 text-xs leading-relaxed text-white/40">
                    Submitting opens WhatsApp with your details pre-filled. No
                    appointment is confirmed automatically — the barbershop will
                    reply to confirm availability.
                  </p>
                </form>
              )}
            </div>
          </Reveal>

          {/* Side panel */}
          <Reveal delay={160} className="lg:col-span-2">
            <div className="flex h-full flex-col gap-6">
              {/* Image */}
              <div className="relative overflow-hidden rounded-3xl">
                <SmartImage
                  src={assetUrl("images/location.jpg")}
                  alt="Warm glowing storefront of a premium barbershop at dusk"
                  className="h-56 w-full object-cover lg:h-64"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-gold">
                    The Experience
                  </p>
                  <p className="mt-2 font-display text-xl font-bold uppercase text-white">
                    Walk in sharp. Leave sharper.
                  </p>
                </div>
              </div>

              {/* How it works */}
              <div className="rounded-3xl border border-white/[0.08] bg-charcoal p-7">
                <h3 className="font-display text-base font-bold uppercase tracking-[0.14em] text-white">
                  How Booking Works
                </h3>
                <ol className="mt-6 space-y-5">
                  {[
                    "Send your enquiry with preferred date and time.",
                    "The team replies on WhatsApp to confirm availability.",
                    "Show up, sit back and get sharpened up.",
                  ].map((step, index) => (
                    <li key={step} className="flex gap-4">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/[0.08] font-display text-xs font-bold text-gold">
                        {index + 1}
                      </span>
                      <p className="pt-1 text-sm leading-relaxed text-mist">{step}</p>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Direct WhatsApp */}
              <div className="rounded-3xl border border-gold/25 bg-gold/[0.07] p-7">
                <div className="flex items-start gap-4">
                  <WhatsAppIcon className="mt-1 h-6 w-6 shrink-0 text-gold" />
                  <div>
                    <h3 className="font-display text-base font-bold uppercase tracking-[0.12em] text-white">
                      Prefer to chat first?
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-mist">
                      Message the shop directly on WhatsApp — same placeholder
                      number, ready to swap for the real line.
                    </p>
                  </div>
                </div>
                <Button
                  href={`https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
                    `Hi ${site.fullName}! I'd like to ask about booking an appointment.`,
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="gold"
                  className="mt-6 w-full"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Chat on WhatsApp
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
