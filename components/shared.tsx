import type { ReactNode } from "react";
import { stats, type testimonials } from "./content";
import { Icon } from "./icons";
import { Eyebrow } from "./section-heading";

export function PageBanner({
  eyebrow,
  title,
  text,
  image,
}: {
  eyebrow: string;
  title: ReactNode;
  text?: string;
  image?: ReactNode;
}) {
  return (
    <section className="bg-linear-to-br from-navy to-navy-deep text-white section-y">
      <div className={`container-main ${image ? "grid items-center gap-10 lg:grid-cols-2 lg:gap-[5vw]" : ""}`}>
        <div>
          <Eyebrow className="text-gold-light">{eyebrow}</Eyebrow>
          <h1 className="mt-3 max-w-[24ch] text-[clamp(2.25rem,1.5rem+2.6vw,5rem)] text-white">{title}</h1>
          {text && <p className="mt-4 text-gray-100">{text}</p>}
        </div>
        {image && <div className="aspect-square overflow-hidden rounded-3xl sm:aspect-[3/2]">{image}</div>}
      </div>
    </section>
  );
}

export function Stats() {
  return (
    <dl className="rise-late container-main grid grid-cols-2 gap-y-8 py-10 lg:grid-cols-4 lg:py-14">
      {stats.map((s) => (
        <div
          key={s.title}
          className="flex flex-col items-center border-gray-300 px-2 text-center odd:border-r lg:border-r lg:last:border-r-0"
        >
          <Icon name={s.icon} className="size-[clamp(2.5rem,3.5vw,4.5rem)] text-gold" />
          <dt className="order-3 text-navy">{s.text}</dt>
          <dd className="mt-2 text-[clamp(1.375rem,1.2rem+0.8vw,2.25rem)] leading-tight font-extrabold text-navy">
            {/^\d/.test(s.title) ? (
              <>
                <span className="sr-only">{s.title}</span>
                {/* The count can start before React has taken over this text. */}
                <span aria-hidden="true" data-count suppressHydrationWarning>{s.title}</span>
              </>
            ) : (
              s.title
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function TestimonialCard({
  testimonial: t,
  className = "",
}: {
  testimonial: (typeof testimonials)[number];
  className?: string;
}) {
  return (
    <li className={`flex flex-col rounded-2xl bg-white p-5 shadow-md transition duration-300 hover:shadow-lg motion-safe:hover:-translate-y-1 3xl:p-8 ${className}`}>
      <Icon name="quote" className="size-9 text-gold" />
      <blockquote className="mt-2 mb-5">“{t.quote}”</blockquote>
      <div className="mt-auto flex flex-wrap items-center gap-3">
        <span
          aria-hidden="true"
          className="flex size-12 items-center justify-center rounded-full bg-green font-bold text-white"
        >
          {t.name.split(" ").map((word) => word[0]).join("")}
        </span>
        <span className="flex-1 leading-snug">
          <span className="block font-bold whitespace-nowrap text-navy">{t.name}</span>
          <span className="block text-small">{t.role}</span>
        </span>
        <span role="img" aria-label="5 out of 5 stars" className="flex text-gold">
          {[1, 2, 3, 4, 5].map((n) => (
            <Icon key={n} name="star" className="size-[1.1em]" />
          ))}
        </span>
      </div>
    </li>
  );
}
