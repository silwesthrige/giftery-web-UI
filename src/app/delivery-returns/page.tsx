import type { Metadata } from "next";
import { PackageX, Truck } from "lucide-react";
import { LegalLayout } from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Delivery & Returns",
  description: "Island-wide delivery with cash on delivery, plus Giftery's returns and exchanges policy.",
  alternates: { canonical: "/delivery-returns" },
};

export default function DeliveryReturnsPage() {
  return (
    <LegalLayout title="Delivery & Returns" current="/delivery-returns">
      <h2 className="mt-0! flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-500 text-white">
          <Truck className="h-5 w-5" />
        </span>
        Delivery
      </h2>
      <ul>
        <li>Island-wide delivery through our courier partners.</li>
        <li>
          Typical delivery time: [2-5] working days after confirmation. Bulk and custom orders: as agreed in your
          quotation.
        </li>
        <li>Delivery charges: [Rs. amount / based on location], shown when we confirm your order.</li>
        <li>Cash on delivery available island-wide.</li>
      </ul>

      <h2 className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ink text-white">
          <PackageX className="h-5 w-5" />
        </span>
        Returns and exchanges
      </h2>
      <ul>
        <li>
          Please check your parcel on delivery. If an item is damaged, defective or wrong, contact us within [3] days with
          photos.
        </li>
        <li>We will replace the item or refund you after checking the issue.</li>
        <li>Customised or branded items can&apos;t be returned unless they are faulty.</li>
        <li>Refused or unclaimed COD parcels may be charged the courier fee on future orders.</li>
      </ul>
    </LegalLayout>
  );
}
