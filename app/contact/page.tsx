import type { Metadata } from "next";
import { ContactDetails } from "@/components/contact";
import { contact } from "@/components/data";
import { EnquiryForm } from "@/components/enquiry-form";
import { PageBanner } from "@/components/shared";

export const metadata: Metadata = {
  title: "Contact GMG Realty | Santosh Nagar, Hyderabad",
  description:
    "Call, WhatsApp or email GMG Realty for plots, villas, apartments and commercial properties in Hyderabad.",
};

const mapQuery = encodeURIComponent(contact.address);

export default function ContactPage() {
  return (
    <main>
      <PageBanner
        eyebrow="Get in Touch"
        title={<>Let’s Find Your <span className="text-gold-light">Next Property</span></>}
        text="Have a question or need expert advice? Our team is here to help you find the right property."
      />
      <section className="bg-slate-50 section-y">
        <div data-reveal="children" className="container-main grid gap-10 lg:grid-cols-2 lg:gap-[5vw]">
          <div>
            <h2>
              Contact <span className="text-green">Details</span>
            </h2>
            <div className="mt-6 text-navy">
              <ContactDetails />
            </div>
          </div>
          <div>
            <h2 className="mb-6">
              Send an <span className="text-green">Enquiry</span>
            </h2>
            <EnquiryForm />
          </div>
        </div>
      </section>
      <section className="section-y">
        <div data-reveal className="container-main">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2>
              Find <span className="text-green">Us</span>
            </h2>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              Open in Google Maps
            </a>
          </div>
          <iframe
            title="Map showing Santosh Nagar, Hyderabad"
            src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="mt-6 aspect-square w-full rounded-3xl border border-gray-200 sm:aspect-[2/1] lg:aspect-[3/1]"
          />
        </div>
      </section>
    </main>
  );
}
