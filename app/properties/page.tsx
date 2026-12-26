import type { Metadata } from "next";
import { Suspense } from "react";
import { Contact } from "@/components/contact";
import { PropertyBrowser, PropertyResults } from "@/components/property-search";
import { PageBanner } from "@/components/shared";

export const metadata: Metadata = {
  title: "Properties for Sale & Rent in Hyderabad | GMG Realty",
  description:
    "Browse plots, villas, apartments and commercial spaces in Hyderabad with GMG Realty. Filter by property type, location and budget.",
};

export default function PropertiesPage() {
  return (
    <main>
      <PageBanner
        eyebrow="Properties"
        title={<>Find the Right <span className="text-gold-light">Property</span></>}
        text="Search plots, villas, apartments and commercial spaces by type, location and budget."
      />
      <section className="bg-slate-50 section-y">
        <div className="container-main">
          <Suspense fallback={<PropertyResults />}>
            <PropertyBrowser />
          </Suspense>
        </div>
      </section>
      <Contact />
    </main>
  );
}
