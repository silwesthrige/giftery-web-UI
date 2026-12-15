import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { fullAddress, legalNav, nav, quoteMessage, site, whatsappLink } from "@/config/site";
import { Logo } from "./Logo";
import { FacebookIcon, WhatsAppIcon } from "./Icons";

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-ink text-white">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-brand-500/25 blur-3xl" />
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.07]" />

      <div className="container-x relative">
        {/* CTA band */}
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/10 py-16 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-brand-400 uppercase">Let&apos;s talk gifts</p>
            <h2 className="max-w-2xl font-display text-4xl leading-[1.05] font-light sm:text-6xl">
              Make your brand <em className="text-brand-400">memorable.</em>
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={whatsappLink(quoteMessage)} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Request a quote <ArrowUpRight className="h-4 w-4" />
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn border border-white/20 text-white hover:bg-white/10">
              <WhatsAppIcon className="h-4 w-4" /> Chat with us
            </a>
          </div>
        </div>

        {/* Columns */}
        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo light />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
              {site.description}. Custom corporate gifts, branded pouches and gift packs, delivered across Sri Lanka.
            </p>
            <a
              href={site.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 transition hover:border-brand-400 hover:bg-brand-500"
              aria-label="Giftery on Facebook"
            >
              <FacebookIcon className="h-4 w-4" />
            </a>
          </div>

          <div className="lg:col-span-2">
            <h3 className="mb-4 text-xs font-semibold tracking-[0.18em] text-white/40 uppercase">Explore</h3>
            <ul className="space-y-3 text-sm">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="text-white/75 transition hover:text-brand-400">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="mb-4 text-xs font-semibold tracking-[0.18em] text-white/40 uppercase">Policies</h3>
            <ul className="space-y-3 text-sm">
              {legalNav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="text-white/75 transition hover:text-brand-400">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="mb-4 text-xs font-semibold tracking-[0.18em] text-white/40 uppercase">Contact</h3>
            <ul className="space-y-4 text-sm text-white/75">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                <span>{fullAddress}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                <a href={site.phoneHref} className="hover:text-brand-400">{site.phoneIntl}</a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                <a href={`mailto:${site.email}`} className="hover:text-brand-400">{site.email}</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Business identity block: Meta reads this. Keep the wording identical on every page. */}
        <div className="border-t border-white/10 py-8 text-[13px] leading-relaxed text-white/55">
          <p>
            <strong className="font-semibold text-white">{site.registeredName}</strong> - Business Reg. No.{" "}
            {site.registrationNumber}
          </p>
          <p>{fullAddress}</p>
          <p>
            Phone / WhatsApp: {site.phoneIntl} · Email: {site.email}
          </p>
          <p className="mt-3 flex flex-wrap gap-x-2 gap-y-1">
            {legalNav.map((n) => (
              <span key={n.href}>
                <Link href={n.href} className="underline-offset-4 hover:text-brand-400 hover:underline">
                  {n.label}
                </Link>{" "}
                ·
              </span>
            ))}
            <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-brand-400 hover:underline">
              Facebook
            </a>
          </p>
          <p className="mt-3 flex flex-wrap justify-between gap-x-6 gap-y-1">
            <span>© 2026 Giftery. All rights reserved.</span>
            <span>
              Developed by <span className="font-semibold text-white/80">G Labs IT Solutions</span>
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
