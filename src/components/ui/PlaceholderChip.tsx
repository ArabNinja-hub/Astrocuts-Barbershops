/** Small dashed gold pill used to flag editable placeholder data throughout the site. */
export function PlaceholderChip({
  text = "Editable placeholder",
  className = "",
}: {
  text?: string;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-dashed border-gold/50 bg-gold/[0.08] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-gold/90 whitespace-nowrap ${className}`}
    >
      {text}
    </span>
  );
}
