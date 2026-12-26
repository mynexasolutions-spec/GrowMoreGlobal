import type { Metadata } from "next";
import { Contact } from "@/components/contact";
import { whatsappLink } from "@/components/data";
import { Icon } from "@/components/icons";
import { PageBanner } from "@/components/shared";
import { TestimonialSlider } from "@/components/testimonial-slider";

export const metadata: Metadata = {
  title: "Client Testimonials | GMG Realty",
  description: "Read what property buyers and investors say about working with GMG Realty.",
};

export default function TestimonialsPage() {
  return (
    <main>
      <PageBanner
        eyebrow="Testimonials"
        title={<>What Our <span className="text-gold-light">Clients Say</span></>}
        text="Experiences shared by property buyers and investors."
      />
      <section className="bg-slate-50 section-y">
        <div className="container-main">
          <TestimonialSlider />
        </div>
      </section>
      <section className="section-y">
        <div data-reveal className="container-main flex flex-col items-center text-center">
          <h2>
            Worked <span className="text-green">With Us?</span>
          </h2>
          <p className="mt-3">Tell us about your experience. Your feedback helps us serve you better.</p>
          <a
            href={whatsappLink("Hi GMG Realty, I would like to share my experience: ")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-green mt-6"
          >
            <Icon name="whatsapp" />
            Share Your Experience
          </a>
        </div>
      </section>
      <Contact />
    </main>
  );
}
