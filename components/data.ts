import type { StaticImageData } from "next/image";
import type { IconName } from "./icons";

import villasDesktop from "@/public/images/category-villas-desktop.png";
import villasMobile from "@/public/images/category-villas-mobile.png";
import apartmentsDesktop from "@/public/images/category-apartments-desktop.png";
import apartmentsMobile from "@/public/images/category-apartments-mobile.png";
import commercialDesktop from "@/public/images/category-commercial-desktop.png";
import commercialMobile from "@/public/images/category-commercial-mobile.png";
import plotsDesktop from "@/public/images/category-plots-desktop.png";
import plotsMobile from "@/public/images/category-plots-mobile.png";
import propertyPlot from "@/public/images/property-plot.png";
import propertyVilla from "@/public/images/property-villa.png";
import propertyApartment from "@/public/images/property-apartment.png";
import propertyCommercial from "@/public/images/property-commercial.png";

export const contact = {
  phones: ["7893605005", "7993066817"],
  whatsapp: "917993066817",
  email: "growmoreglobal06@gmail.com",
  address: "17-1-375/a/31/h Santosh Nagar, Hyderabad",
  facebook: "https://www.facebook.com/share/1C9P1Jcifu/",
  instagram: "https://www.instagram.com/realtygmg",
};

export const founder = {
  name: "Mohammed Abdul Hai Akram",
  role: "Founder & Chairman, Grow More Global",
  rera: "A02400005300",
};

export const whatsappLink = (message: string) =>
  `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;

export const enquireLink = whatsappLink(
  "Hi GMG Realty, I would like to enquire about a property.",
);

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Properties", href: "/properties" },
  { label: "Services", href: "/services" },
  { label: "Why Choose Us", href: "/why-choose-us" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
];

export const propertyTypes = [
  "Plots / Land",
  "Apartments",
  "Villas",
  "Farm Lands",
  "Commercial",
  "Fractional Investments",
] as const;
export type PropertyType = (typeof propertyTypes)[number];
export type Deal = "Buy" | "Rent";

export const categories: {
  type: PropertyType;
  icon: IconName;
  desktop: StaticImageData;
  mobile: StaticImageData;
}[] = [
  { type: "Villas", icon: "home", desktop: villasDesktop, mobile: villasMobile },
  { type: "Apartments", icon: "building", desktop: apartmentsDesktop, mobile: apartmentsMobile },
  { type: "Commercial", icon: "chart", desktop: commercialDesktop, mobile: commercialMobile },
  { type: "Plots / Land", icon: "file", desktop: plotsDesktop, mobile: plotsMobile },
];

export type Property = {
  /** Used in the page URL: /properties/<slug>. Must be unique. */
  slug: string;
  title: string;
  type: PropertyType;
  deal: Deal;
  location: string;
  /** Rupees: total price for Buy, monthly rent for Rent. */
  amount: number;
  price: string;
  area: string;
  beds?: number;
  baths?: number;
  image: StaticImageData;
  description: string[];
};

export const properties: Property[] = [
  {
    slug: "residential-plot-shamshabad",
    title: "Residential Plot",
    type: "Plots / Land",
    deal: "Buy",
    location: "Shamshabad",
    amount: 4_200_000,
    price: "₹42 Lakh",
    area: "200 Sq. Yards",
    image: propertyPlot,
    description: [
      "A 200 square yard residential plot in Shamshabad, Hyderabad, for buyers who want to build their own home or hold land as a long-term investment.",
      "Contact us for the exact plot location, layout approval details and a site visit.",
    ],
  },
  {
    slug: "3-bhk-premium-villa-kompally",
    title: "3 BHK Premium Villa",
    type: "Villas",
    deal: "Buy",
    location: "Kompally",
    amount: 14_500_000,
    price: "₹1.45 Cr",
    area: "2,150 Sq.ft",
    beds: 3,
    baths: 3,
    image: propertyVilla,
    description: [
      "A 3 BHK premium villa in Kompally, Hyderabad, with 3 bedrooms and 3 bathrooms across 2,150 square feet. It suits families looking for the space and privacy of an independent home.",
      "Contact us for the floor plan, approval documents and a site visit.",
    ],
  },
  {
    slug: "2-bhk-apartment-gachibowli",
    title: "2 BHK Apartment",
    type: "Apartments",
    deal: "Rent",
    location: "Gachibowli",
    amount: 28_000,
    price: "₹28,000",
    area: "1,200 Sq.ft",
    beds: 2,
    baths: 3,
    image: propertyApartment,
    description: [
      "A 2 BHK apartment for rent in Gachibowli, Hyderabad, with 1,200 square feet of space. It suits families and working professionals who want to live in this part of the city.",
      "Contact us for the deposit, maintenance charges, move-in date and a visit.",
    ],
  },
  {
    slug: "commercial-space-hitech-city",
    title: "Commercial Space",
    type: "Commercial",
    deal: "Buy",
    location: "Hitech City",
    amount: 28_000_000,
    price: "₹2.80 Cr",
    area: "3,000 Sq.ft",
    image: propertyCommercial,
    description: [
      "A 3,000 square foot commercial space in Hitech City, Hyderabad, for businesses that want their own premises and for commercial property investors.",
      "Contact us for the floor details, permitted use, approval documents and a site visit.",
    ],
  },
];

/** "3 Beds, 3 Baths" for homes, the property type for everything else. */
export const roomsLabel = (p: Property) =>
  p.beds ? `${p.beds} Beds, ${p.baths} Baths` : p.type;

export const budgets: Record<Deal, { label: string; min: number; max: number }[]> = {
  Buy: [
    { label: "Under ₹50 Lakh", min: 0, max: 5_000_000 },
    { label: "₹50 Lakh to ₹1.5 Cr", min: 5_000_000, max: 15_000_000 },
    { label: "Above ₹1.5 Cr", min: 15_000_000, max: Infinity },
  ],
  Rent: [
    { label: "Under ₹25,000", min: 0, max: 25_000 },
    { label: "₹25,000 to ₹50,000", min: 25_000, max: 50_000 },
    { label: "Above ₹50,000", min: 50_000, max: Infinity },
  ],
};
