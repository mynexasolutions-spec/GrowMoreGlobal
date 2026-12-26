import Image from "next/image";
import Link from "next/link";
import { ArtImage } from "./art-image";
import { categories, properties, roomsLabel, type Property } from "./data";
import { Icon } from "./icons";
import { SectionHeading } from "./section-heading";
import { Slider } from "./slider";

/** Two cards per row on phones and tablets, four from laptops up. */
export function PropertyGrid({ items, eager }: { items: Property[]; eager?: boolean }) {
  return (
    <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 3xl:gap-8">
      {items.map((p) => (
        <PropertyCard key={p.slug} property={p} eager={eager} />
      ))}
    </ul>
  );
}

/** On phones a slider with two cards in view; from tablets up the same grid as PropertyGrid. */
export function PropertySlider({ items }: { items: Property[] }) {
  return (
    <div className="mt-6 sm:mt-8">
      <Slider
        name="Properties"
        count={items.length}
        visible={[2, 4, 4]}
        className="auto-cols-[calc((100%-var(--gap))/2)] grid-rows-[repeat(5,auto)] [--gap:0.75rem] sm:mx-0 sm:grid-flow-row sm:auto-cols-auto sm:grid-cols-2 sm:grid-rows-none sm:gap-5 sm:overflow-visible sm:p-0 lg:grid-cols-4 3xl:gap-8"
      >
        {items.map((p) => (
          <PropertyCard key={p.slug} property={p} />
        ))}
      </Slider>
    </div>
  );
}

/** Shares its rows with its neighbours (subgrid), so every part lines up across cards. */
function PropertyCard({ property: p, eager }: { property: Property; eager?: boolean }) {
  return (
    <li className="group relative row-span-5 snap-start snap-always grid grid-rows-subgrid gap-y-0 overflow-hidden rounded-2xl bg-white shadow-md transition duration-300 sm:row-span-6 hover:shadow-xl motion-safe:hover:-translate-y-1 has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-gold">
      <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[3/2]">
        <Image
          src={p.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 80vw"
          loading={eager ? "eager" : "lazy"}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <h3 className="px-3 pt-2.5 max-sm:min-h-[calc(2lh+0.625rem)] text-[clamp(1rem,0.9rem+0.45vw,1.5rem)] sm:px-4 sm:pt-4 3xl:px-6">
        {/* The link covers the whole card. */}
        <Link href={`/properties/${p.slug}`} className="outline-none after:absolute after:inset-0">
          {p.title}
        </Link>
      </h3>
      <p className="flex items-center gap-1.5 px-3 pt-0.5 text-small max-sm:leading-normal sm:px-4 sm:pt-1 3xl:px-6">
        <Icon name="pin" className="size-[1.1em] shrink-0 text-gold max-sm:hidden" />
        <span>
          {p.location}
          <span className="sr-only">, Hyderabad</span>
          <span aria-hidden="true"> · </span>
          <span className="font-bold whitespace-nowrap text-green">
            <span className="max-sm:sr-only">For </span>
            {dealLabel(p)}
          </span>
        </span>
      </p>
      <p className="px-3 pt-1 pb-2 max-sm:leading-normal sm:px-4 sm:pt-2 sm:pb-3 3xl:px-6">
        <Price property={p} className="text-[clamp(1.125rem,1rem+0.6vw,1.875rem)]" />
      </p>
      <ul className="mx-3 space-y-0.5 border-t border-gray-200 pt-2 pb-3 text-small font-medium text-navy max-sm:leading-normal sm:mx-4 sm:space-y-1 sm:pt-3 sm:pb-0 3xl:mx-6">
        <li className="flex items-center gap-1.5">
          <Icon name={p.beds ? "bed" : p.type === "Commercial" ? "building" : "layers"} className="size-[1.15em]" />
          {roomsLabel(p)}
        </li>
        <li className="flex items-center gap-1.5">
          <Icon name="area" className="size-[1.15em]" />
          {p.area}
        </li>
      </ul>
      <p aria-hidden="true" className="px-4 pt-3 pb-4 text-nav font-semibold text-green group-hover:underline max-sm:hidden 3xl:px-6 3xl:pb-6">
        View Details
      </p>
    </li>
  );
}

function dealLabel(property: Property) {
  return property.deal === "Buy" ? "Sale" : "Rent";
}

export function DealTag({ property, className = "" }: { property: Property; className?: string }) {
  return (
    <span className={`rounded-full bg-green px-3 py-1 text-small leading-normal font-semibold text-white ${className}`}>
      For {dealLabel(property)}
    </span>
  );
}

export function Price({ property, className = "" }: { property: Property; className?: string }) {
  return (
    <span className={`leading-tight font-extrabold whitespace-nowrap text-navy ${className}`}>
      {property.price}
      {property.deal === "Rent" && <span className="text-small font-semibold"> / Month</span>}
    </span>
  );
}

export function Categories() {
  return (
    <section className="section-y">
      <div className="container-main">
        <SectionHeading
          eyebrow="Explore"
          title={<>Property <span className="text-green">Categories</span></>}
          text="A wide range of real estate options tailored for your needs."
        />
        <div data-reveal="children" className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 3xl:gap-8">
          {categories.map(({ type, icon, desktop, mobile }) => (
            <Link
              key={type}
              href={`/properties?type=${encodeURIComponent(type)}#results`}
              className="group overflow-hidden rounded-2xl bg-green text-white shadow-md transition duration-300 hover:shadow-xl motion-safe:hover:-translate-y-1"
            >
              <span className="block aspect-square overflow-hidden sm:aspect-[3/2]">
                <ArtImage
                  desktop={desktop}
                  mobile={mobile}
                  alt=""
                  sizes="(min-width: 1024px) 23vw, 46vw"
                  className="transition-transform duration-500 group-hover:scale-105"
                />
              </span>
              <span className="flex min-h-14 items-center gap-2 px-3 py-3 text-nav font-semibold sm:gap-3 sm:px-5">
                <Icon name={icon} className="size-6 text-gold-light" />
                {type}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FeaturedProperties() {
  return (
    <section id="properties" className="bg-slate-50 section-y">
      <div className="container-main">
        <div className="flex flex-col items-center gap-5 lg:grid lg:grid-cols-[1fr_auto_1fr]">
          <div className="lg:col-start-2">
            <SectionHeading
              eyebrow="Featured Properties"
              title="Our Latest Properties"
              text="Handpicked properties with great value and prime locations."
            />
          </div>
          <Link href="/properties" className="btn btn-outline lg:justify-self-end">
            View All Properties
          </Link>
        </div>
        <PropertySlider items={properties.slice(0, 4)} />
      </div>
    </section>
  );
}
