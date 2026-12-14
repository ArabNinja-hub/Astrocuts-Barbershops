import { Button } from "./ui/Button";
import { CalendarIcon, WhatsAppIcon } from "./ui/Icons";
import { buildWhatsAppLink, site } from "../config/site";

/**
 * Fixed bottom conversion bar — phones and small tablets only.
 * Keeps "Book" and WhatsApp one tap away at every scroll position,
 * respecting notched-device safe areas.
 */
export function MobileCTABar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/[0.08] bg-ink/95 backdrop-blur-xl lg:hidden"
      style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}
    >
      <div className="flex items-center gap-3 px-4 pt-3">
        <Button href="#book" variant="gold" className="flex-1 !py-3.5">
          <CalendarIcon className="h-4 w-4" />
          Book Now
        </Button>
        <Button
          href={buildWhatsAppLink(
            `Hi ${site.fullName}! I'd like to ask about booking an appointment.`,
          )}
          target="_blank"
          rel="noopener noreferrer"
          variant="outline"
          className="!h-[50px] !w-[50px] !rounded-full !p-0"
          aria-label="Chat on WhatsApp"
        >
          <WhatsAppIcon className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}
