import { site } from "@/config/site";

/** LocalBusiness structured data for the home page. */
export function LocalBusinessJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: site.name,
    legalName: site.registeredName,
    description: site.description,
    slogan: site.tagline,
    url: site.url,
    logo: `${site.url}/images/giftery-logo.jpg`,
    image: `${site.url}/images/pouch-blush-plain.jpg`,
    telephone: site.phoneIntl.replace(/\s/g, ""),
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.countryCode,
    },
    areaServed: { "@type": "Country", name: "Sri Lanka" },
    paymentAccepted: "Cash",
    currenciesAccepted: "LKR",
    openingHours: "Mo-Su 00:00-23:59",
    sameAs: [site.facebook],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
