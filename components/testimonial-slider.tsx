import { testimonials } from "./content";
import { TestimonialCard } from "./shared";
import { Slider } from "./slider";

/** Shows 1 card on phones, 2 on tablets and 3 from laptops up. */
export function TestimonialSlider() {
  return (
    <Slider
      name="Client testimonials"
      count={testimonials.length}
      visible={[1, 2, 3]}
      className="auto-cols-[100%] [--gap:1.25rem] sm:auto-cols-[calc((100%-var(--gap))/2)] lg:auto-cols-[calc((100%-2*var(--gap))/3)] 3xl:[--gap:2rem]"
    >
      {testimonials.map((t) => (
        <TestimonialCard key={t.name} testimonial={t} className="snap-start snap-always" />
      ))}
    </Slider>
  );
}
