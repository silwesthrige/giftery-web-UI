import { whatsappLink } from "@/config/site";
import { WhatsAppIcon } from "./Icons";

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink("Hi Giftery, I'd like to place an order")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Giftery on WhatsApp"
      className="group fixed right-5 bottom-5 z-50 flex items-center sm:right-7 sm:bottom-7"
    >
      <span className="pointer-events-none mr-3 hidden translate-x-2 rounded-full bg-ink px-4 py-2 text-sm font-medium text-white opacity-0 shadow-lg transition duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
        Order on WhatsApp
      </span>
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,0.9)] transition-transform duration-300 group-hover:scale-110">
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-whatsapp" />
        <WhatsAppIcon className="relative h-7 w-7" />
      </span>
    </a>
  );
}
