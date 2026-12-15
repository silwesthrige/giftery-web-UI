import type { Metadata } from "next";
import { LegalLayout } from "@/components/LegalLayout";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions for orders, prices, payment and custom branding at Giftery.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalLayout title="Terms & Conditions" current="/terms">
      <ol>
        <li>
          <strong>Orders</strong> - Orders are confirmed once we contact you by phone, SMS or WhatsApp. We may decline or
          cancel an order if a product is unavailable or details can&apos;t be verified.
        </li>
        <li>
          <strong>Prices</strong> - Prices are in Sri Lankan Rupees and may change without notice. Corporate and bulk
          prices are given by quotation.
        </li>
        <li>
          <strong>Payment</strong> - We accept cash on delivery. [Add bank transfer or other methods if offered.] Bulk or
          customised orders may require an advance payment.
        </li>
        <li>
          <strong>Custom branding</strong> - You confirm you have the right to use any logo or artwork you send us.
          Customised items can&apos;t be cancelled after production starts.
        </li>
        <li>
          <strong>Product images</strong> - Colours may vary slightly from photos due to screens and materials.
        </li>
        <li>
          <strong>Liability</strong> - Our liability is limited to the value of the order.
        </li>
        <li>
          <strong>Governing law</strong> - These terms are governed by the laws of Sri Lanka.
        </li>
        <li>
          <strong>Contact</strong> - <a href={`mailto:${site.email}`}>{site.email}</a> ·{" "}
          <a href={site.phoneHref}>{site.phoneIntl}</a>
        </li>
      </ol>
    </LegalLayout>
  );
}
