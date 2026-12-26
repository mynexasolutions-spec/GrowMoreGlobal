import type { ReactNode } from "react";
import { contact, enquireLink } from "./data";
import { Icon, type IconName } from "./icons";
import { Eyebrow } from "./section-heading";

const socials = [
  { icon: "facebook", label: "Facebook", href: contact.facebook, color: "bg-[#1877f2]" },
  {
    icon: "instagram",
    label: "Instagram",
    href: contact.instagram,
    color: "bg-linear-to-tr from-[#f58529] via-[#dd2a7b] to-[#515bd4]",
  },
] as const;

function ContactRow({ icon, children }: { icon: IconName; children: ReactNode }) {
  return (
    <li className="flex items-center gap-4">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gold-light text-navy-deep">
        <Icon name={icon} className="size-6" />
      </span>
      <span className="min-w-0 [overflow-wrap:anywhere]">{children}</span>
    </li>
  );
}

export function ContactDetails() {
  return (
    <ul className="space-y-4">
      <ContactRow icon="phone">
        {contact.phones.map((phone, i) => (
          <span key={phone}>
            {i > 0 && " / "}
            <a href={`tel:+91${phone}`} className="inline-block py-2 underline-offset-4 hover:underline">
              {phone}
            </a>
          </span>
        ))}
      </ContactRow>
      <ContactRow icon="mail">
        <a href={`mailto:${contact.email}`} className="inline-block py-2 underline-offset-4 hover:underline">
          {contact.email}
        </a>
      </ContactRow>
      <ContactRow icon="pin">{contact.address}</ContactRow>
      <li className="flex flex-wrap items-center gap-3 pt-1">
        {socials.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`GMG Realty on ${s.label}`}
            className={`flex size-11 items-center justify-center rounded-full text-white ${s.color}`}
          >
            <Icon name={s.icon} className="size-6" />
          </a>
        ))}
        <span>Follow us on Social Media</span>
      </li>
    </ul>
  );
}

export function Contact() {
  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden bg-linear-to-br from-navy to-navy-deep text-white section-y"
    >
      <div className="absolute -top-24 -right-24 -z-10 size-48 rounded-full bg-gold-light xl:-top-32 xl:-right-32 xl:size-64" />
      <svg
        viewBox="0 0 240 200"
        className="absolute right-6 bottom-0 -z-10 hidden w-[17vw] text-white/25 xl:block"
        fill="none"
        stroke="currentColor"
        aria-hidden="true"
      >
        <path d="M10 200V110h45v90M55 200V60l50-20v160M105 200V85h45v115M150 200V20l45 25v155M195 200v-80h35v80" />
        <path strokeDasharray="5 7" d="M22 122v78M34 122v78M44 122v78M67 70v130M80 65v135M93 60v140M118 98v102M130 98v102M140 98v102M162 45v155M173 50v150M184 55v145M207 132v68M218 132v68" />
      </svg>

      <div data-reveal="children" className="container-main grid gap-10 lg:grid-cols-2 lg:gap-16 xl:grid-cols-[1fr_1fr_12vw]">
        <div>
          <Eyebrow className="text-gold-light">Get in Touch</Eyebrow>
          <h2 className="mt-2 text-white">
            Let’s Find Your
            <br />
            <span className="text-gold-light">Next Property</span>
          </h2>
          <p className="mt-4 text-gray-100">
            Have a question or need expert advice? Our team is here to help you find the right
            property.
          </p>
          <a href={enquireLink} target="_blank" rel="noopener noreferrer" className="btn btn-gold mt-6">
            <Icon name="whatsapp" />
            Enquire on WhatsApp
          </a>
        </div>
        <div className="lg:border-l lg:border-white/40 lg:pl-16">
          <ContactDetails />
        </div>
      </div>
    </section>
  );
}
