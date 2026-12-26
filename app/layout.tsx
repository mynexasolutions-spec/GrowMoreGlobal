import type { Metadata } from "next";
import { DM_Serif_Display, Roboto } from "next/font/google";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Motion } from "@/components/motion";
import "./globals.css";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin", "latin-ext"],
});

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "GMG Realty | Plots, Villas & Commercial Property in Hyderabad",
  description:
    "Premium plots, villas, residential and commercial properties in prime Hyderabad locations. GMG Realty (Grow More Global) is your trusted partner in real estate.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${roboto.variable} ${dmSerif.variable}`}
    >
      <body>
        <Header />
        {children}
        <Footer />
        <Motion />
      </body>
    </html>
  );
}
