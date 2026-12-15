import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";
import { FacebookIcon, WhatsAppIcon } from "@/components/Icons";
import { fullAddress, site, whatsappLink } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact us",
  description:
    "Contact Giftery for orders, quotations and delivery questions. Phone and WhatsApp +94 76 553 7184, email support@giftery.lk, NO 39, Polkotuwa, Hambawela, Badulla, Sri Lanka.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const rows = [
    { icon: Phone, label: "Phone", value: site.phoneLocal, href: site.phoneHref },
    { icon: WhatsAppIcon, label: "WhatsApp", value: site.phoneIntl, href: whatsappLink(), external: true },
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: MapPin, label: "Address", value: fullAddress },
    { icon: Clock, label: "Hours", value: site.hours },
    { icon: FacebookIcon, label: "Facebook", value: site.facebookLabel, href: site.facebook, external: true },
  ];

  return (
    <>
      <PageHero
        eyebrow="We're here to help"
        title={
          <>
            Contact <em className="text-gradient font-normal">us</em>
          </>
        }
        intro="We're happy to help with orders, quotations and delivery questions."
      />

      <section className="container-x">
        <div className="grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="card h-full p-3">
              <ul className="divide-y divide-ink/5">
                {rows.map(({ icon: Icon, label, value, href, external }) => {
                  const content = (
                    <>
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-500 group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-semibold tracking-[0.14em] text-muted uppercase">{label}</span>
                        <span className="mt-0.5 block font-medium break-words">{value}</span>
                      </span>
                    </>
                  );
                  return (
                    <li key={label}>
                      {href ? (
                        <a
                          href={href}
                          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          className="group flex items-center gap-4 rounded-2xl p-4 transition hover:bg-cream"
                        >
                          {content}
                        </a>
                      ) : (
                        <div className="group flex items-center gap-4 p-4">{content}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="card mt-6 overflow-hidden p-2.5">
            <iframe
              title="Giftery location map, Hambawela, Badulla"
              src="https://www.google.com/maps?q=Polkotuwa,+Hambawela,+Badulla,+Sri+Lanka&output=embed"
              className="h-[420px] w-full rounded-[1.4rem] grayscale-[35%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </section>
    </>
  );
}
