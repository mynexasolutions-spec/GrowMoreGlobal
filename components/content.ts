import type { IconName } from "./icons";

export type IconItem = { icon: IconName; title: string; text?: string };

export const stats: IconItem[] = [
  { icon: "users", title: "1000+", text: "Happy Clients" },
  { icon: "building", title: "250+", text: "Properties Sold" },
  { icon: "award", title: "5+", text: "Years of Experience" },
  { icon: "pin", title: "Prime", text: "Locations" },
];

export const values: IconItem[] = [
  { icon: "shield", title: "Trust & Transparency" },
  { icon: "layers", title: "Expert Guidance" },
  { icon: "handshake", title: "Complete Support" },
];

export const services: IconItem[] = [
  { icon: "home", title: "Property Buying", text: "Find and buy your dream property at the best value." },
  { icon: "coins", title: "Property Selling", text: "Get the right buyers and best market price." },
  { icon: "chart", title: "Investment Advisory", text: "Expert guidance for high-return investments." },
  { icon: "file", title: "Documentation Support", text: "Complete assistance with legal and registration process." },
];

/** Section id on the services page: "Property Buying" is /services#property-buying. */
export const serviceId = (title: string) => title.toLowerCase().replaceAll(" ", "-");

export const reasons: IconItem[] = [
  { icon: "shield", title: "Transparent Dealings" },
  { icon: "layers", title: "Verified Properties" },
  { icon: "chart", title: "High Investment Value" },
  { icon: "headset", title: "Expert Guidance" },
  { icon: "file", title: "Legal Assistance" },
  { icon: "handshake", title: "End-to-End Support" },
];

// Demo text. Replace every entry with a real client review before launch.
export const testimonials = [
  {
    quote: "GMG Realty helped me find the perfect plot at a great location. The process was smooth and completely transparent.",
    name: "Ramesh Kumar",
    role: "Property Buyer",
  },
  {
    quote: "Very professional team! They guided me at every step and helped me invest in the right property.",
    name: "Priya Sharma",
    role: "Investor",
  },
  {
    quote: "Great experience with GMG Realty. Their support, documentation and communication were excellent.",
    name: "Sandeep Reddy",
    role: "Home Buyer",
  },
  {
    quote: "They understood our budget and showed us only the homes that matched it. We found our apartment without any stress.",
    name: "Anjali Verma",
    role: "Apartment Buyer",
  },
  {
    quote: "Clear answers to every question and proper paperwork from start to finish. Buying my farm land was simple.",
    name: "Imran Khan",
    role: "Farm Land Buyer",
  },
  {
    quote: "The team helped me choose the right commercial space for my business and stayed in touch even after the deal.",
    name: "Lakshmi Rao",
    role: "Business Owner",
  },
];
