import type { Metadata } from "next";
import { ArtImage } from "@/components/art-image";
import { Contact } from "@/components/contact";
import { founder } from "@/components/data";
import { Icon, type IconName } from "@/components/icons";
import { Eyebrow, SectionHeading } from "@/components/section-heading";
import { PageBanner } from "@/components/shared";
import aboutDesktop from "@/public/images/about-desktop.png";
import aboutMobile from "@/public/images/about-mobile.png";

export const metadata: Metadata = {
  title: "About GMG Realty | Founder, Expertise & Vision",
  description:
    "GMG Realty, led by Mohammed Abdul Hai Akram, offers professional property advisory services across Hyderabad and the emerging growth corridors of Telangana.",
};

const expertise: { icon: IconName; title: string; text: string }[] = [
  { icon: "area", title: "Open Plots", text: "Residential plots in approved layouts." },
  { icon: "building", title: "Apartments & Flats", text: "Quality residential properties for families and investors." },
  { icon: "home", title: "Luxury Villas", text: "Premium villas and independent homes." },
  { icon: "sprout", title: "Farm Lands", text: "Carefully selected agricultural and farmhouse land opportunities." },
  { icon: "chart", title: "Commercial Properties", text: "Properties for business and commercial investment." },
  { icon: "coins", title: "Fractional Investments", text: "Selected real estate investment opportunities." },
];

const commitments: { icon: IconName; text: string }[] = [
  { icon: "shield", text: "Transparency in every transaction" },
  { icon: "key", text: "Genuine property opportunities" },
  { icon: "file", text: "Proper documentation and approval verification" },
  { icon: "headset", text: "Professional guidance throughout the buying process" },
  { icon: "handshake", text: "Long-term customer relationships" },
];

export default function AboutPage() {
  return (
    <main>
      <PageBanner
        eyebrow="About GMG Realty"
        title={
          <>
            Growing Trust. <span className="text-gold-light">Creating Real Estate Opportunities.</span>
          </>
        }
        image={
          <ArtImage
            desktop={aboutDesktop}
            mobile={aboutMobile}
            alt="Modern GMG Realty branded office building"
            sizes="(min-width: 1024px) 45vw, 92vw"
            eager
          />
        }
      />

      <section className="section-y">
        <div data-reveal="children" className="container-main grid gap-8 lg:grid-cols-2 lg:gap-[5vw]">
          <div>
            <Eyebrow className="text-green">Our Founder</Eyebrow>
            <h2 className="mt-2">{founder.name}</h2>
            <p className="mt-3 font-semibold text-green">
              Founder &amp; Chairman, Grow More Global | GMG Realty
            </p>
            <p className="mt-6 inline-flex items-center gap-3 rounded-2xl border-2 border-gold px-5 py-3 font-medium text-navy">
              <Icon name="shield" className="size-8 text-gold" />
              <span className="leading-snug">
                Telangana RERA Registration
                <strong className="block">No. {founder.rera}</strong>
              </span>
            </p>
          </div>
          <div className="space-y-5">
            <p>
              Mohammed Abdul Hai Akram, Founder and Chairman of Grow More Global, brings a strong
              vision and business-focused approach to the real estate industry. With a commitment to
              trust, transparency and customer satisfaction, he leads GMG Realty with the mission of
              making property buying, selling and investment simpler, safer and more rewarding.
            </p>
            <p>
              Under his leadership, GMG Realty is focused on identifying promising real estate
              opportunities and providing professional property advisory services across Hyderabad
              and emerging growth corridors of Telangana.
            </p>
            <p>
              With Telangana RERA registration (No. {founder.rera}), he is committed to maintaining
              professional standards and guiding customers towards informed property decisions.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 section-y">
        <div className="container-main">
          <SectionHeading
            eyebrow="What We Offer"
            title={<>Our Real Estate <span className="text-green">Expertise</span></>}
            text="GMG Realty offers a wide range of property solutions."
          />
          <ul data-reveal="children" className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 3xl:gap-8">
            {expertise.map((e) => (
              <li key={e.title} className="flex gap-4 rounded-2xl bg-white p-6 shadow-md 3xl:p-8">
                <Icon name={e.icon} className="size-[clamp(2.25rem,2.6vw,3.5rem)] text-gold" />
                <div>
                  <h3>{e.title}</h3>
                  <p className="mt-1">{e.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-green text-white section-y">
        <div data-reveal="children" className="container-main grid gap-10 lg:grid-cols-2 lg:gap-[5vw]">
          <div>
            <h2 className="text-white">
              Our Commitment <span className="text-gold-light">to Customers</span>
            </h2>
            <p className="mt-5">
              At GMG Realty, we believe that every property investment should begin with trust and
              proper guidance.
            </p>
            <p className="mt-4">
              We focus on properties with verifiable approvals and documentation, including
              applicable HMDA and DTCP layout approvals and RERA-registered projects.
            </p>
          </div>
          <div>
            <h3 className="text-gold-light">Our approach is built around</h3>
            <ul className="mt-3 divide-y divide-white/25">
              {commitments.map((c) => (
                <li key={c.text} className="flex items-center gap-4 py-3.5 font-medium">
                  <Icon name={c.icon} className="size-7 text-gold-light" />
                  {c.text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div data-reveal className="container-main flex flex-col items-center text-center">
          <h2>
            Our <span className="text-green">Vision</span>
          </h2>
          <p className="mt-5">
            To become a trusted real estate advisory brand, connecting people with genuine property
            opportunities and helping individuals, families and investors make confident real estate
            decisions.
          </p>
          <p className="mt-8 font-display text-[clamp(1.375rem,1.1rem+1.2vw,2.5rem)] leading-tight text-balance text-navy">
            Your Trust. Our Commitment. <span className="text-green">Your Future.</span>
          </p>
        </div>
      </section>

      <Contact />
    </main>
  );
}
