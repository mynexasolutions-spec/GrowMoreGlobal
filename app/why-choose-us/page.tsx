import type { Metadata } from "next";
import Link from "next/link";
import { Contact } from "@/components/contact";
import { reasons } from "@/components/content";
import { founder } from "@/components/data";
import { Icon } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { PageBanner, Stats } from "@/components/shared";

export const metadata: Metadata = {
  title: "Why Choose GMG Realty | Trusted Real Estate Advisors in Hyderabad",
  description:
    "Transparent dealings, verified properties, expert guidance and documentation support. See why property buyers choose GMG Realty.",
};

// Same order as `reasons`.
const details = [
  "Clear information about the property, its price and its paperwork, in every transaction.",
  "We focus on properties with verifiable approvals and documentation.",
  "Promising opportunities across Hyderabad and emerging growth corridors of Telangana.",
  "Professional guidance throughout the buying process, from first call to final decision.",
  "Help with documents, approval verification and the registration process.",
  "One team to support you while buying, selling or investing, and afterwards.",
];

export default function WhyChooseUsPage() {
  return (
    <main>
      <PageBanner
        eyebrow="Why Choose GMG Realty"
        title={<>Why Property Buyers <span className="text-gold-light">Trust Us</span></>}
        text="Every property investment should begin with trust and proper guidance."
      />
      <Stats />

      <section className="bg-slate-50 section-y">
        <div className="container-main">
          <SectionHeading eyebrow="Our Strengths" title={<>What You Can <span className="text-green">Expect From Us</span></>} />
          <ul data-reveal="children" className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 3xl:gap-8">
            {reasons.map((r, i) => (
              <li key={r.title} className="rounded-2xl bg-white p-6 shadow-md 3xl:p-8">
                <Icon name={r.icon} className="size-[clamp(2.5rem,3vw,4rem)] text-gold" />
                <h3 className="mt-3">{r.title}</h3>
                <p className="mt-1">{details[i]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-green text-white section-y">
        <div data-reveal="children" className="container-main grid items-center gap-8 lg:grid-cols-2 lg:gap-[5vw]">
          <div>
            <h2 className="text-white">
              Led by a <span className="text-gold-light">RERA&#8209;Registered</span> Founder
            </h2>
            <p className="mt-4">
              {founder.name} leads GMG Realty with a commitment to trust, transparency and customer
              satisfaction.
            </p>
            <Link href="/about" className="btn btn-gold mt-7">
              Meet Our Founder
            </Link>
          </div>
          <p className="flex items-center gap-5 rounded-3xl border-2 border-gold-light p-6 sm:p-8">
            <Icon name="shield" className="size-[clamp(3rem,4vw,5rem)] text-gold-light" />
            <span>
              Telangana RERA Registration No.
              <strong className="block text-[clamp(1.375rem,1.2rem+0.8vw,2.25rem)] leading-tight">{founder.rera}</strong>
            </span>
          </p>
        </div>
      </section>

      <Contact />
    </main>
  );
}
