import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function SparkleIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12 2l2.2 7.1L22 12l-7.8 2.9L12 22l-2.2-7.1L2 12l7.8-2.9L12 2z" />
    </svg>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...base} {...props}>
      <path d="M4 12h16M14 6l6 6-6 6" />
    </svg>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...base} {...props}>
      <path d="M6.5 3h3l1.5 4-2 1.5a12 12 0 0 0 6.5 6.5L17 13l4 1.5v3a2.5 2.5 0 0 1-2.7 2.5C10.4 19.3 4.7 13.6 4 5.7A2.5 2.5 0 0 1 6.5 3z" />
    </svg>
  );
}

export function WhatsAppIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12 2.04a9.9 9.9 0 0 0-8.5 14.94L2 22l5.2-1.36A9.9 9.9 0 1 0 12 2.04zm0 1.86a8.04 8.04 0 1 1-4.13 14.9l-.3-.18-3.08.8.82-3-.2-.3A8.04 8.04 0 0 1 12 3.9zm-3.2 4c-.16 0-.42.06-.64.3-.22.24-.85.83-.85 2.02 0 1.2.87 2.35 1 2.51.12.17 1.7 2.72 4.19 3.71 2.07.82 2.48.66 2.93.62.45-.04 1.44-.59 1.65-1.16.2-.57.2-1.05.14-1.16-.06-.1-.22-.16-.46-.28s-1.44-.71-1.66-.79c-.22-.08-.39-.12-.55.12-.16.24-.63.79-.77.95-.14.16-.28.18-.52.06-.25-.12-1.04-.38-1.98-1.22a7.4 7.4 0 0 1-1.38-1.71c-.14-.24-.02-.37.11-.49.11-.11.25-.28.37-.42.12-.14.16-.24.24-.4.08-.16.04-.31-.02-.43-.06-.12-.54-1.32-.75-1.8-.19-.46-.39-.4-.54-.41h-.32z" />
    </svg>
  );
}

export function MapPinIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...base} {...props}>
      <path d="M12 21s-7-5.2-7-11a7 7 0 0 1 14 0c0 5.8-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...base} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.2 2" />
    </svg>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...base} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7.5l9 6 9-6" />
    </svg>
  );
}

export function ScissorsIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...base} {...props}>
      <circle cx="6" cy="6" r="2.5" />
      <circle cx="6" cy="18" r="2.5" />
      <path d="M20 4L8.6 15.4M20 20L8.6 8.6" />
    </svg>
  );
}

export function ClipperIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...base} {...props}>
      <path d="M9 2h6v4H9zM8 6h8l2 4v3l-3 1v3l-2 3-2-3v-3l-3-1v-3l2-4z" />
      <path d="M10 10h4M10 13h4" />
    </svg>
  );
}

export function RazorIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...base} {...props}>
      <path d="M4 20l4-4M8 16l7.5-7.5a2 2 0 0 1 2.8 0l1.2 1.2a2 2 0 0 1 0 2.8L12 20l-4-4z" />
      <path d="M14 8l2 2" />
    </svg>
  );
}

export function ComboIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...base} {...props}>
      <circle cx="6" cy="17" r="2.5" />
      <circle cx="18" cy="17" r="2.5" />
      <path d="M7.5 15.5L17 6M16.5 15.5L7 6M4 3h16M4 21h3" />
    </svg>
  );
}

export function KidsIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...base} {...props}>
      <circle cx="12" cy="9" r="5" />
      <path d="M5 21a7 7 0 0 1 14 0M9 8.5h.01M15 8.5h.01M9.5 11.5a3.5 3.5 0 0 0 5 0" />
    </svg>
  );
}

export function CombIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...base} {...props}>
      <rect x="3" y="6" width="18" height="4" rx="1.5" />
      <path d="M6 10v8M10 10v8M14 10v8M18 10v8" />
    </svg>
  );
}

export function StarIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...base} {...props}>
      <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3z" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...base} {...props}>
      <path d="M4 12.5l5 5L20 6.5" />
    </svg>
  );
}

export function CalendarIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...base} {...props}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M8 3v4M16 3v4M3 10h18" />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...base} {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...base} {...props}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...base} {...props}>
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...base} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function TikTokIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M16.5 3c.3 2.1 1.6 3.6 3.7 3.9v2.7c-1.3.1-2.6-.2-3.7-.9v5.9c0 3.8-2.8 6.3-6.2 6.3A5.9 5.9 0 0 1 4.5 15c0-3.4 2.7-6 6.3-5.7v2.9c-.4-.1-.9-.2-1.3-.2a2.9 2.9 0 0 0 .1 5.8c1.7 0 2.9-1.2 2.9-3V3h4z" />
    </svg>
  );
}

export function FacebookIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M14 8.5V7c0-.8.2-1.2 1.3-1.2H17V3h-2.6C11.6 3 10.7 4.4 10.7 6.7v1.8H9V11h1.7v10h3.2V11h2.2l.3-2.5H14z" />
    </svg>
  );
}

export function XIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M17.7 3H20l-6.1 7L21 21h-5.6l-4.4-5.7L5.9 21H3.6l6.5-7.5L3.2 3h5.7l4 5.2L17.7 3zm-1 16h1.2L8 4.8H6.7L16.7 19z" />
    </svg>
  );
}

export function QuoteIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M9.5 6C6.5 7.3 4.5 10.2 4.5 13.7c0 2.7 1.5 4.3 3.6 4.3 1.9 0 3.3-1.5 3.3-3.4 0-1.9-1.3-3.3-3.1-3.3-.3 0-.8.1-.9.1.4-1.7 1.8-3.3 3.4-4.2L9.5 6zm9 0c-3 1.3-5 4.2-5 7.7 0 2.7 1.5 4.3 3.6 4.3 1.9 0 3.3-1.5 3.3-3.4 0-1.9-1.3-3.3-3.1-3.3-.3 0-.8.1-.9.1.4-1.7 1.8-3.3 3.4-4.2L18.5 6z" />
    </svg>
  );
}
