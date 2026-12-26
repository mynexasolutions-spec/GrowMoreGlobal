import Link from "next/link";
import { ArtImage } from "@/components/art-image";
import { Contact } from "@/components/contact";
import { contact, founder } from "@/components/data";
import { reasons, services, values } from "@/components/content";
import { Icon } from "@/components/icons";
import { Categories, FeaturedProperties } from "@/components/properties";
import { SearchBar } from "@/components/property-search";
import { Eyebrow, SectionHeading } from "@/components/section-heading";
import { Stats } from "@/components/shared";
import { TestimonialSlider } from "@/components/testimonial-slider";
import aboutDesktop from "@/public/images/about-desktop.png";
import aboutMobile from "@/public/images/about-mobile.png";
import heroDesktop from "@/public/images/hero-desktop.png";
import heroMobile from "@/public/images/hero-mobile.png";

const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: "GMG Realty",
  legalName: "Grow More Global",
  founder: { "@type": "Person", name: founder.name },
  telephone: contact.phones.map((phone) => `+91${phone}`),
  email: contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "17-1-375/a/31/h Santosh Nagar",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    addressCountry: "IN",
  },
  sameAs: [contact.facebook, contact.instagram],
};

function Hero() {
  return (
    <section id="home">
      <div className="relative isolate lg:flex lg:min-h-[40vw] lg:items-center">
        <svg width="0" height="0" className="absolute" aria-hidden="true">
          <clipPath id="hero-curve" clipPathUnits="objectBoundingBox">
            <path d="M.46 0C.22 .16 .3 .55 .08 1H1V0Z" />
          </clipPath>
        </svg>

        <div className="container-main pt-10 pb-8 lg:pt-12 lg:pb-24">
          <div className="hero-in lg:w-[46%]">
            <Eyebrow className="text-green">Grow More Global</Eyebrow>
            <h1 className="mt-2 text-h1 leading-[1.05]">
              GMG <span className="text-green">Realty</span>
            </h1>
            <p className="mt-2 font-display text-[clamp(1.5rem,1.1rem+1.5vw,3rem)] leading-tight text-navy">
              Your Trusted Partner
              <br />
              in Real Estate
            </p>
            <div className="draw mt-5 h-1 w-16 origin-left rounded bg-gold" />
            <p className="mt-5 max-w-[42ch]">
              Premium Plots, Villas, Residential &amp; Commercial Properties in Prime Locations.
            </p>
            <div className="btn-row mt-7">
              <Link href="/properties" className="btn btn-green">
                Explore Properties
              </Link>
              <Link href="/contact" className="btn btn-outline">
                <Icon name="phone" className="size-[1.1em] text-gold" />
                Contact Us
              </Link>
            </div>
          </div>
        </div>

        <div className="relative lg:absolute lg:inset-y-0 lg:right-0 lg:-z-10 lg:w-[60%]">
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 hidden h-full w-full overflow-visible lg:block"
            aria-hidden="true"
          >
            <path className="fill-gold" d="M43 0C15 16 22 55 -3 100H20L60 0Z" />
            <path className="fill-green" d="M41 0C13 16 20 55 -5 100H5.500C27.500 55 19.500 16 44 0Z" />
          </svg>
          <div className="relative aspect-square overflow-hidden border-t-4 border-gold sm:aspect-[3/2] lg:aspect-auto lg:h-full lg:border-0 lg:[clip-path:url(#hero-curve)]">
            <ArtImage
              desktop={heroDesktop}
              mobile={heroMobile}
              alt="Modern two-storey luxury villa with landscaped garden"
              sizes="(min-width: 1024px) 60vw, 100vw"
              eager
              className="settle object-right"
            />
          </div>
        </div>
      </div>

      <div className="container-main relative z-10 -mt-8 lg:-mt-12">
        <SearchBar />
      </div>

      <Stats />
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section-y">
      <div className="container-main grid items-center gap-12 lg:grid-cols-2 lg:gap-[5vw]">
        <div data-reveal className="relative p-3 sm:p-4">
          <div className="absolute top-0 left-0 h-2/5 w-2/5 rounded-3xl bg-green" />
          <div className="absolute top-0 right-0 h-3/5 w-2/5 rounded-3xl bg-gold-light" />
          <div className="absolute bottom-0 left-0 h-2/5 w-2/5 rounded-3xl bg-gold" />
          <div className="relative aspect-square overflow-hidden rounded-3xl border-4 border-white shadow-xl sm:aspect-[3/2] sm:border-8">
            <ArtImage
              desktop={aboutDesktop}
              mobile={aboutMobile}
              alt="Modern GMG Realty branded office building"
              sizes="(min-width: 1024px) 45vw, 92vw"
            />
          </div>
        </div>
        <div data-reveal>
          <div className="flex items-center gap-4">
            <Eyebrow className="text-green">About Us</Eyebrow>
            <span data-draw className="h-0.5 w-12 origin-left bg-gold" />
          </div>
          <h2 className="mt-2">
            About <span className="text-green">Grow More Global</span>
          </h2>
          <p className="mt-4">
            GMG Realty is focused on identifying promising real estate opportunities and providing
            professional property advisory services across Hyderabad and emerging growth corridors of
            Telangana. We focus on properties with verifiable approvals and documentation.
          </p>
          <ul className="mt-8 grid grid-cols-3 divide-x divide-gray-300">
            {values.map((v) => (
              <li key={v.title} className="flex flex-col items-center gap-2 px-1 text-center sm:px-3">
                <Icon name={v.icon} className="size-[clamp(2.25rem,3vw,4rem)] text-gold" />
                <span className="text-small leading-snug font-bold text-navy sm:text-nav">{v.title}</span>
              </li>
            ))}
          </ul>
          <Link href="/about" className="btn btn-green mt-8">
            Know More About Us
          </Link>
        </div>
      </div>

      <div className="container-main mt-[clamp(2.5rem,4vw,5rem)]">
        <div data-reveal className="grid gap-6 rounded-3xl bg-slate-50 p-6 sm:p-8 lg:grid-cols-2 lg:items-center lg:gap-[5vw] 3xl:p-12">
          <div>
            <p className="font-display text-[clamp(1.5rem,1.2rem+1.2vw,2.5rem)] leading-tight text-navy">
              {founder.name}
            </p>
            <p className="mt-2 font-semibold text-green">{founder.role}</p>
            <p className="mt-1">Telangana RERA Registration No. {founder.rera}</p>
          </div>
          <blockquote className="max-w-[45ch] text-h3 leading-relaxed text-navy">
            “Building relationships through trust, transparency and genuine real estate
            opportunities.”
          </blockquote>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section
      id="services"
      className="bg-linear-to-br from-navy to-navy-deep section-y"
    >
      <div className="container-main">
        <SectionHeading
          onDark
          eyebrow="Our Services"
          title="Complete Real Estate Solutions"
          text="End-to-end support for buying, selling and investing in properties."
        />
        <ul data-reveal="children" className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-10 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/30">
          {services.map((s) => (
            <li key={s.title} className="row-span-3 grid grid-rows-subgrid justify-items-center gap-y-0 text-center sm:px-4 3xl:px-8">
              <Icon name={s.icon} className="size-[clamp(2.75rem,3.5vw,4.5rem)] text-gold-light" />
              <h3 className="mt-3 text-white">{s.title}</h3>
              <p className="mt-2 max-w-[28ch] text-gray-100">{s.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section id="why-us" className="relative isolate lg:my-[clamp(3rem,5vw,6.5rem)]">
      <div className="absolute inset-y-0 left-0 -z-10 hidden w-[46%] rounded-r-[clamp(6rem,11vw,16rem)] bg-gold-light lg:block" />
      <div className="absolute inset-y-0 left-0 -z-10 hidden w-[45%] rounded-r-[clamp(6rem,11vw,16rem)] bg-green lg:block" />
      <div className="lg:container-main lg:grid lg:grid-cols-[42%_1fr] lg:items-center lg:gap-[7%]">
        <div className="bg-green py-12 lg:bg-transparent lg:py-[clamp(4rem,6vw,8rem)]">
          <div data-reveal className="max-lg:container-main">
            <Eyebrow className="text-gold-light">Why Choose GMG Realty</Eyebrow>
            <h2 className="mt-3 text-white">
              Why Property
              <br />
              Buyers <span className="text-gold-light">Trust Us</span>
            </h2>
            <div data-draw className="mt-5 h-1 w-16 origin-left rounded bg-gold" />
          </div>
        </div>
        <div className="max-lg:container-main max-lg:my-10">
        <ul data-reveal className="grid grid-cols-2 gap-px bg-gray-300 sm:grid-cols-3">
          {reasons.map((r) => (
            <li key={r.title} className="flex flex-col items-center gap-2 bg-white px-3 py-5 text-center">
              <Icon name={r.icon} className="size-[clamp(2.25rem,3vw,4rem)] text-gold" />
              <span className="max-w-[14ch] text-nav leading-snug font-bold text-navy">{r.title}</span>
            </li>
          ))}
        </ul>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section id="testimonials" className="bg-slate-50 section-y">
      <div className="container-main">
        <SectionHeading eyebrow="Testimonials" title="What Our Clients Say" />
        <div className="mt-8">
          <TestimonialSlider />
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }}
      />
        <main>
          <Hero />
          <About />
          <Services />
          <Categories />
          <FeaturedProperties />
          <WhyUs />
          <Testimonials />
          <Contact />
        </main>
    </>
  );
}
