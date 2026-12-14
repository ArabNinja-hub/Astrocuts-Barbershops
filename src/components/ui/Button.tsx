import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "gold" | "outline" | "ghost" | "dark";
type Size = "md" | "lg";

const base =
  "btn-press inline-flex items-center justify-center gap-2.5 font-semibold uppercase tracking-[0.14em] rounded-full cursor-pointer select-none";

const variants: Record<Variant, string> = {
  gold: "bg-gold text-ink hover:bg-gold-light shadow-[0_10px_30px_-12px_rgba(201,164,92,0.55)] hover:shadow-[0_16px_40px_-12px_rgba(201,164,92,0.65)]",
  outline:
    "border border-white/25 text-white hover:border-gold hover:text-gold bg-white/[0.02] hover:bg-gold/[0.07]",
  ghost: "text-mist hover:text-white",
  dark: "bg-charcoal text-cloud border border-white/10 hover:border-gold/40 hover:text-gold",
};

const sizes: Record<Size, string> = {
  md: "text-[11px] md:text-xs px-6 py-3.5",
  lg: "text-xs md:text-sm px-8 py-4.5",
};

interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}

interface NativeButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}

function classes(variant: Variant, size: Size, className: string) {
  return `${base} ${variants[variant]} ${sizes[size]} ${className}`;
}

export function Button({
  variant = "gold",
  size = "md",
  className = "",
  children,
  ...props
}: LinkProps) {
  return (
    <a className={classes(variant, size, className)} {...props}>
      {children}
    </a>
  );
}

export function ActionButton({
  variant = "gold",
  size = "md",
  className = "",
  children,
  ...props
}: NativeButtonProps) {
  return (
    <button type="button" className={classes(variant, size, className)} {...props}>
      {children}
    </button>
  );
}
