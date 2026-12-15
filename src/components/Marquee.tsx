import { Sparkles } from "lucide-react";

const items = [
  "Corporate gifts",
  "Branded pouches",
  "Your logo, your way",
  "Island-wide delivery",
  "Cash on delivery",
  "Bulk orders",
  "Seasonal gift offers",
  "Staff welcome packs",
];

export function Marquee({ dark = false }: { dark?: boolean }) {
  const row = [...items, ...items];
  return (
    <div
      className={`relative flex overflow-hidden py-5 ${dark ? "bg-ink text-white" : "bg-brand-500 text-white"}`}
      aria-hidden="true"
    >
      <div className="flex shrink-0 animate-marquee items-center gap-10 pr-10 whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-2xl font-light italic sm:text-3xl">
            {t}
            <Sparkles className="h-5 w-5 opacity-70" />
          </span>
        ))}
      </div>
    </div>
  );
}
