import { Mail, MapPin, Phone } from "lucide-react";
import { fullAddress, site, whatsappLink } from "@/config/site";
import { WhatsAppIcon } from "./Icons";

export function ContactStrip() {
  const items = [
    { icon: Phone, label: "Phone", value: site.phoneLocal, href: site.phoneHref },
    { icon: WhatsAppIcon, label: "WhatsApp", value: site.phoneIntl, href: whatsappLink(), external: true },
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: MapPin, label: "Address", value: fullAddress },
  ];
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {items.map(({ icon: Icon, label, value, href, external }) => {
        const inner = (
          <>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-500 group-hover:text-white">
              <Icon className="h-5 w-5" />
            </span>
            <span className="min-w-0">
              <span className="block text-xs font-semibold tracking-[0.14em] text-muted uppercase">{label}</span>
              <span className="mt-1 block text-[15px] leading-snug font-medium break-words text-ink">{value}</span>
            </span>
          </>
        );
        return href ? (
          <a
            key={label}
            href={href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="group card flex items-start gap-4 p-5 transition hover:-translate-y-1"
          >
            {inner}
          </a>
        ) : (
          <div key={label} className="group card flex items-start gap-4 p-5">
            {inner}
          </div>
        );
      })}
    </div>
  );
}
