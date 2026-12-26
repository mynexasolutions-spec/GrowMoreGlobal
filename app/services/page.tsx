import type { Metadata } from "next";
import { ArtImage } from "@/components/art-image";
import { Contact } from "@/components/contact";
import { serviceId, services } from "@/components/content";
import { categories, whatsappLink } from "@/components/data";
import { Icon } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { PageBanner } from "@/components/shared";

export const metadata: Metadata = {
  title: "Real Estate Services in Hyderabad | GMG Realty",
  description:
    "Property buying, property selling, investment advisory and documentation support from GMG Realty, Hyderabad.",
};

const [villas, apartments, commercial, plots] = categories;

// Same order as `services`.
const details = [
  {
    image: villas,
    text: "Share your preferred location, property type and budget. We suggest suitable plots, apartments, villas, farm lands and commercial properties, and guide you until the purchase is complete.",
    points: ["Options matched to your needs", "Guidance on site visits", "Approvals checked before you decide"],
  },
  {
    image: apartments,
    text: "Planning to sell? We help you present your property clearly, understand its market value and connect with interested buyers.",
    points: ["Guidance on pricing", "Clear property presentation", "Support during buyer discussions"],
  },
  {
    image: commercial,
    text: "We help you compare opportunities across Hyderabad and the emerging growth corridors of Telangana, so that you can make an informed decision for your goals and budget.",
    points: ["Residential and commercial options", "Farm lands and open plots", "Selected fractional investments"],
  },
  {
    image: plots,
    text: "Proper paperwork protects your purchase. We help you understand the documents and approvals that apply to your property, including HMDA, DTCP and RERA.",
    points: ["Layout approval verification", "Property document guidance", "Support through registration"],
  },
];

const steps = [
  { title: "Tell us your need", text: "Share the property type, location and budget on call or WhatsApp." },
  { title: "Review the options", text: "We suggest properties that fit your requirement." },
  { title: "Visit and verify", text: "See the property and go through its approvals and documents." },
  { title: "Complete the deal", text: "Get guidance through paperwork and registration." },
];

export default function ServicesPage() {
  return (
    <main>
      <PageBanner
        eyebrow="Our Services"
        title={<>Complete Real Estate <span className="text-gold-light">Solutions</span></>}
        text="End-to-end support for buying, selling and investing in properties."
      />

      <section className="section-y">
        <div className="container-main space-y-[clamp(3rem,5vw,6rem)]">
          {services.map((service, i) => {
            const { image, text, points } = details[i];
            return (
              <article key={service.title} id={serviceId(service.title)} data-reveal="children" className="grid scroll-mt-6 items-center gap-7 lg:grid-cols-2 lg:gap-[5vw]">
                <div className={`aspect-square overflow-hidden rounded-3xl sm:aspect-[3/2] ${i % 2 ? "lg:order-2" : ""}`}>
                  <ArtImage
                    desktop={image.desktop}
                    mobile={image.mobile}
                    alt=""
                    sizes="(min-width: 1024px) 45vw, 92vw"
                    eager={i === 0}
                  />
                </div>
                <div>
                  <Icon name={service.icon} className="size-[clamp(2.75rem,3.5vw,4.5rem)] text-gold" />
                  <h2 className="mt-3">{service.title}</h2>
                  <p className="mt-4">{text}</p>
                  <ul className="mt-5 space-y-2 font-medium text-navy">
                    {points.map((point) => (
                      <li key={point} className="flex items-center gap-3">
                        <Icon name="shield" className="size-6 text-green" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={whatsappLink(`Hi GMG Realty, I would like to know more about ${service.title}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-green mt-7"
                  >
                    <Icon name="whatsapp" />
                    Enquire Now
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-slate-50 section-y">
        <div className="container-main">
          <SectionHeading eyebrow="How It Works" title={<>Simple Steps, <span className="text-green">Clear Guidance</span></>} />
          <ol data-reveal="children" className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 3xl:gap-8">
            {steps.map((step, i) => (
              <li key={step.title} className="rounded-2xl bg-white p-6 shadow-md 3xl:p-8">
                <span aria-hidden="true" className="font-display text-[clamp(2rem,1.6rem+1.2vw,3.5rem)] leading-none text-gold">
                  {i + 1}
                </span>
                <h3 className="mt-3">{step.title}</h3>
                <p className="mt-1">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Contact />
    </main>
  );
}
