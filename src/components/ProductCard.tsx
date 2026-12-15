import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { productWhatsappLink } from "@/config/site";
import { WhatsAppIcon } from "./Icons";

export type Product = {
  slug: string;
  name: string;
  description: string;
  image: string;
  alt: string;
  category: string;
  badge?: string;
  price: number | null;
};

export function ProductCard({ product, cta = "Order on WhatsApp" }: { product: Product; cta?: string }) {
  return (
    <article className="group card flex h-full flex-col overflow-hidden p-2.5 transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-25px_rgba(31,26,23,0.35)]">
      <div className="relative aspect-[4/3.4] overflow-hidden rounded-[1.4rem] bg-sand">
        <Image
          src={product.image}
          alt={product.alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-700 ease-out group-hover:scale-110"
        />
        {product.badge && (
          <span
            className={`absolute top-3.5 left-3.5 rounded-full px-3 py-1 text-[11px] font-bold tracking-wider uppercase shadow-sm ${
              product.badge === "Best seller" ? "bg-brand-500 text-white" : "bg-white/90 text-ink backdrop-blur"
            }`}
          >
            {product.badge}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col px-3.5 pt-5 pb-3">
        <p className="text-xs font-semibold tracking-[0.14em] text-brand-600 uppercase">{product.category}</p>
        <h3 className="mt-1.5 font-display text-2xl leading-tight">{product.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{product.description}</p>
        <div className="mt-5 flex items-center justify-between gap-3">
          <span className="text-sm text-muted">
            {product.price ? (
              <>
                from <strong className="text-base text-ink">Rs. {product.price.toLocaleString("en-US")}</strong>
              </>
            ) : (
              <span className="font-medium text-ink/70">Price on request</span>
            )}
          </span>
          <a
            href={productWhatsappLink(product.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-ink py-2.5 pr-3 pl-4 text-xs font-semibold text-white transition group-hover:bg-whatsapp"
          >
            <WhatsAppIcon className="h-4 w-4" />
            {cta}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </article>
  );
}
