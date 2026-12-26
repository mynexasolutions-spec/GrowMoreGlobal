import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Contact } from "@/components/contact";
import { contact, properties, whatsappLink } from "@/components/data";
import { Icon } from "@/components/icons";
import { PhotoViewer } from "@/components/photo-viewer";
import { DealTag, Price, PropertySlider } from "@/components/properties";

export function generateStaticParams() {
  return properties.map(({ slug }) => ({ slug }));
}

type Params = PageProps<"/properties/[slug]">["params"];

async function getProperty(params: Params) {
  const { slug } = await params;
  return properties.find((p) => p.slug === slug) ?? notFound();
}

export async function generateMetadata({
  params,
}: PageProps<"/properties/[slug]">): Promise<Metadata> {
  const p = await getProperty(params);
  return {
    title: `${p.title} for ${p.deal === "Buy" ? "Sale" : "Rent"} in ${p.location}, Hyderabad | GMG Realty`,
    description: p.description[0],
  };
}

// Only the parts that need the slug read `params`, each inside its own Suspense
// boundary, so the rest of the page can be prefetched once for every property.
export default function PropertyPage({ params }: PageProps<"/properties/[slug]">) {
  return (
    <main>
      <section className="pt-5 pb-[clamp(3rem,5vw,6.5rem)]">
        <div className="container-main">
          <nav aria-label="Breadcrumb" className="text-small">
            <ol className="flex flex-wrap items-center gap-x-2">
              <li>
                <Link href="/" className="inline-block py-2.5 hover:underline">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/properties" className="inline-block py-2.5 hover:underline">Properties</Link>
              </li>
              <Suspense fallback={null}>
                <CurrentCrumb params={params} />
              </Suspense>
            </ol>
          </nav>
          <Suspense fallback={<DetailsSkeleton />}>
            <Details params={params} />
          </Suspense>
        </div>
      </section>

      <section className="bg-slate-50 section-y">
        <div className="container-main">
          <div data-reveal className="flex flex-wrap items-center justify-between gap-4">
            <h2>
              Other <span className="text-green">Properties</span>
            </h2>
            <Link href="/properties" className="btn btn-outline">
              View All Properties
            </Link>
          </div>
          <Suspense fallback={<div className="mt-8 h-[30rem]" />}>
            <OtherProperties params={params} />
          </Suspense>
        </div>
      </section>

      <Contact />
    </main>
  );
}

async function CurrentCrumb({ params }: { params: Params }) {
  const p = await getProperty(params);
  return (
    <>
      <li aria-hidden="true">/</li>
      <li aria-current="page" className="font-semibold text-navy">{p.title}</li>
    </>
  );
}

async function OtherProperties({ params }: { params: Params }) {
  const p = await getProperty(params);
  return <PropertySlider items={properties.filter((other) => other !== p).slice(0, 4)} />;
}

/** Same layout as the top of `Details`, so nothing jumps when the content arrives. */
function DetailsSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading property"
      className="mt-3 grid gap-8 lg:grid-cols-[3fr_2fr] lg:gap-[4vw]"
    >
      <div className="aspect-[3/2] self-start rounded-3xl bg-gray-200" />
      <div className="space-y-4">
        <div className="h-10 w-3/4 rounded-lg bg-gray-200" />
        <div className="h-6 w-1/2 rounded-lg bg-gray-200" />
        <div className="h-10 w-2/5 rounded-lg bg-gray-200" />
        <div className="h-72 rounded-2xl bg-gray-100" />
      </div>
    </div>
  );
}

async function Details({ params }: { params: Params }) {
  const p = await getProperty(params);
  const forSale = p.deal === "Buy";
  const place = `${p.location}, Hyderabad`;

  const facts = [
    ["Property Type", p.type],
    ["Listed For", forSale ? "Sale" : "Rent"],
    ["Location", place],
    ["Area", p.area],
    ...(p.beds ? [["Bedrooms", p.beds], ["Bathrooms", p.baths]] : []),
  ];

  return (
    <>
      <div className="mt-3 grid gap-8 lg:grid-cols-[3fr_2fr] lg:gap-[4vw]">
        <div className="group relative aspect-[3/2] self-start overflow-hidden rounded-3xl">
          <PhotoViewer src={p.image} alt={`${p.title} in ${place}`} />
          <DealTag property={p} className="pointer-events-none absolute top-4 left-4" />
        </div>

        <div>
          <h1 className="text-h2">{p.title}</h1>
          <p className="mt-2 flex items-center gap-2">
            <Icon name="pin" className="size-[1.2em] text-gold" />
            {place}
          </p>
          <p className="mt-4">
            <Price property={p} className="text-[clamp(1.75rem,1.4rem+1.4vw,3rem)]" />
          </p>
          <dl className="mt-5 divide-y divide-gray-200 border-y border-gray-200">
            {facts.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4 py-2.5">
                <dt>{label}</dt>
                <dd className="text-right font-semibold text-navy">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="btn-row mt-6">
            <a
              href={whatsappLink(`Hi GMG Realty, I am interested in the ${p.title} in ${place}. Please share more details.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-green"
            >
              <Icon name="whatsapp" />
              Enquire on WhatsApp
            </a>
            <a href={`tel:+${contact.whatsapp}`} className="btn btn-outline">
              <Icon name="phone" className="size-[1.1em] text-gold" />
              Call Now
            </a>
          </div>
        </div>
      </div>

      <div data-reveal="children" className="mt-[clamp(2.5rem,4vw,5rem)] grid gap-10 lg:grid-cols-[3fr_2fr] lg:gap-[4vw]">
        <div>
          <h2>
            About This <span className="text-green">Property</span>
          </h2>
          <div className="mt-4 space-y-4">
            {p.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div className="self-start rounded-3xl bg-slate-50 p-6 sm:p-8">
          <h3>How We Help</h3>
          <ul className="mt-4 space-y-3 font-medium text-navy">
            {[
              "Site visit guidance",
              forSale ? "Approval and document verification" : "Clear rental terms",
              forSale ? "Support through registration" : "Support with the rental agreement",
            ].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <Icon name="shield" className="size-6 text-green" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
