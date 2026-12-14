/**
 * AstroCutts Barbershop — site configuration
 * ===========================================
 * DEMONSTRATION WEBSITE — EDITABLE PLACEHOLDERS.
 * Every business detail below (phone, WhatsApp number, address, opening
 * hours, prices, social links) is a clearly-marked placeholder, not real
 * AstroCutts data. Replace the values here and the whole site updates.
 */

export interface Service {
  id: string;
  name: string;
  description: string;
  /** Indicative demo price — editable placeholder, not a real business price. */
  price: number;
  icon: "scissors" | "clipper" | "razor" | "combo" | "kids" | "comb";
}

export interface GalleryItem {
  id: number;
  src: string;
  alt: string;
  title: string;
  category: "Fades" | "Classic" | "Beard" | "Styling";
  /** Tailwind aspect class for the grid tile. */
  ratio: string;
}

export const site = {
  name: "AstroCutts",
  fullName: "AstroCutts Barbershop",
  tagline: "More Than a Haircut. It's a Statement.",

  /**
   * PLACEHOLDER PHONE NUMBER — used for tel: links and the WhatsApp
   * booking integration. +1 (202) 555-0100 sits in the officially
   * reserved fictional range, so it cannot dial a real person.
   * Replace both values with the shop's real number in international
   * format (WhatsApp: digits only, no "+" and no spaces).
   */
  phone: {
    display: "+1 (202) 555-0100",
    tel: "+12025550100",
  },

  /** PLACEHOLDER — WhatsApp number, digits only (no "+"). */
  whatsappNumber: "12025550100",

  /** PLACEHOLDER — replace with the shop's real inbox. `.example` is a reserved demo domain. */
  email: "bookings@astrocutts.example",

  /** PLACEHOLDER ADDRESS — replace with the shop's real address. */
  address: {
    line1: "[Street Address — placeholder]",
    line2: "[Area / Suburb — placeholder]",
    city: "[City — placeholder]",
  },

  /** PLACEHOLDER OPENING HOURS — replace the dashes with real times. */
  hours: [
    { days: "Monday — Friday", time: "[ opening — closing ]" },
    { days: "Saturday", time: "[ opening — closing ]" },
    { days: "Sunday", time: "[ opening — closing ]" },
    { days: "Public holidays", time: "[ hours — placeholder ]" },
  ],

  /**
   * PLACEHOLDER TIME SLOTS offered in the booking form.
   * Replace with the shop's real availability windows.
   */
  timeSlots: [
    "09:00 AM",
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "01:00 PM",
    "02:00 PM",
    "03:00 PM",
    "04:00 PM",
    "05:00 PM",
    "06:00 PM",
  ],

  /** PLACEHOLDER SOCIAL LINKS — currently pointing at each platform's homepage. Replace with real profiles. */
  socials: [
    { name: "Instagram", url: "https://www.instagram.com" },
    { name: "TikTok", url: "https://www.tiktok.com" },
    { name: "Facebook", url: "https://www.facebook.com" },
    { name: "X", url: "https://x.com" },
  ],
} as const;

/** Indicative DEMO prices only — editable placeholders, not real business pricing. */
export const services: Service[] = [
  {
    id: "classic-haircut",
    name: "Classic Haircut",
    description:
      "Timeless scissor-and-clipper work, tailored to your head shape and finished with a razor-sharp neckline.",
    price: 25,
    icon: "scissors",
  },
  {
    id: "skin-fade",
    name: "Skin Fade",
    description:
      "A seamless blur from skin to length, blended by eye and edged up with surgical precision.",
    price: 30,
    icon: "clipper",
  },
  {
    id: "beard-grooming",
    name: "Beard Grooming",
    description:
      "Shape, line-up and conditioning — a beard sculpted to balance your face, finished with hot towel.",
    price: 20,
    icon: "razor",
  },
  {
    id: "cut-beard-combo",
    name: "Haircut & Beard Combo",
    description:
      "The full reset. A precision haircut paired with a sculpted beard trim in one sitting.",
    price: 40,
    icon: "combo",
  },
  {
    id: "kids-haircut",
    name: "Kids Haircut",
    description:
      "Patient, friendly cuts for younger clients (12 & under) — same standard of care, calmer pace.",
    price: 18,
    icon: "kids",
  },
  {
    id: "hair-styling",
    name: "Hair Styling",
    description:
      "Wash, blow-dry and styling for events, shoots or everyday polish — finished the way you wear it.",
    price: 22,
    icon: "comb",
  },
];

/** Gallery of haircut styles — demo imagery, replace with the shop's own work. */
export const gallery: GalleryItem[] = [
  {
    id: 1,
    src: "images/gallery-01.jpg",
    alt: "Client with a sharp skin fade and groomed beard",
    title: "Precision Skin Fade",
    category: "Fades",
    ratio: "aspect-[3/4]",
  },
  {
    id: 2,
    src: "images/gallery-02.jpg",
    alt: "Client with a classic side-part haircut in a tailored suit",
    title: "Classic Side Part",
    category: "Classic",
    ratio: "aspect-[3/4]",
  },
  {
    id: 3,
    src: "images/gallery-03.jpg",
    alt: "Barber sculpting a full beard with a straight razor",
    title: "Beard Sculpting",
    category: "Beard",
    ratio: "aspect-[3/4]",
  },
  {
    id: 4,
    src: "images/gallery-04.jpg",
    alt: "Client with a textured crop haircut with matte finish",
    title: "Textured Crop",
    category: "Styling",
    ratio: "aspect-[3/4]",
  },
  {
    id: 5,
    src: "images/gallery-05.jpg",
    alt: "Client with a voluminous modern pompadour hairstyle",
    title: "Modern Pompadour",
    category: "Styling",
    ratio: "aspect-[3/4]",
  },
  {
    id: 6,
    src: "images/gallery-06.jpg",
    alt: "Client receiving a hot towel shave in the barber chair",
    title: "Hot Towel Shave",
    category: "Beard",
    ratio: "aspect-[3/4]",
  },
] as const;

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "gallery", label: "Gallery" },
  { id: "contact", label: "Contact" },
] as const;

/**
 * Prefixes a public-directory path with Vite's base URL, so images resolve
 * both in local dev ("/") and on GitHub Pages ("/<repo>/").
 */
export function assetUrl(path: string): string {
  return `${import.meta.env.BASE_URL}${path}`;
}

/** Builds a wa.me deep link with a pre-filled appointment enquiry message. */
export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
