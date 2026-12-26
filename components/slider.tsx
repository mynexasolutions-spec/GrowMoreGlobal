"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const SLIDE_EVERY_MS = 5000;

/** Distance between two cards, and the last position the list can scroll to. */
function measure(list: HTMLUListElement) {
  const [first, second] = list.children as unknown as HTMLElement[];
  const step = second.offsetLeft - first.offsetLeft;
  return { step, last: Math.round((list.scrollWidth - list.clientWidth) / step) };
}

function goTo(list: HTMLUListElement | null, position: number) {
  list?.scrollTo({ left: position * measure(list).step });
}

/** A row of cards that moves one card at a time, by itself, by swipe or with the dots. */
export function Slider({
  name,
  count,
  visible: [onPhone, onTablet, onLaptop],
  className,
  children,
}: {
  /** What the cards are, in the plural, for screen readers. */
  name: string;
  count: number;
  /** Cards in view on phones, tablets and laptops. Must match the column widths in className. */
  visible: [number, number, number];
  className: string;
  children: ReactNode;
}) {
  const list = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false); // mouse or finger on it, or keyboard focus inside it

  // Runs again after every move, so a swipe or a dot click restarts the wait.
  useEffect(() => {
    if (paused || held || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      const el = list.current;
      if (!el || document.hidden) return;
      const { top, bottom } = el.getBoundingClientRect();
      if (bottom < 0 || top > innerHeight) return;
      const { last } = measure(el);
      if (last > 0) goTo(el, index >= last ? 0 : index + 1);
    }, SLIDE_EVERY_MS);
    return () => clearInterval(timer);
  }, [index, paused, held]);

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={name}
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <ul
        ref={list}
        data-reveal="children"
        tabIndex={0}
        aria-label={name}
        onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / measure(e.currentTarget).step))}
        className={`-mx-2 grid snap-x snap-mandatory scroll-px-2 grid-flow-col gap-x-(--gap) overflow-x-auto px-2 pt-2 pb-4 [scrollbar-width:none] motion-safe:scroll-smooth ${className}`}
      >
        {children}
      </ul>
      <div
        className={`mt-2 flex items-center justify-center ${count <= onTablet ? "sm:hidden" : ""} ${count <= onLaptop ? "lg:hidden" : "lg:flex"}`}
      >
        {/* One dot per position: with more cards in view the list stops earlier. */}
        {Array.from({ length: count - onPhone + 1 }, (_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`${name}: go to ${i + 1}`}
            aria-current={i === index || undefined}
            onClick={() => goTo(list.current, i)}
            className={`group grid h-11 w-9 place-items-center sm:w-11 ${i > count - onTablet ? "sm:hidden" : ""} ${i > count - onLaptop ? "lg:hidden" : ""}`}
          >
            <span className="h-3 w-3 rounded-full bg-slate-400 transition-all group-aria-[current]:w-7 group-aria-[current]:bg-green" />
          </button>
        ))}
        <button
          type="button"
          aria-label={`${paused ? "Play" : "Pause"} ${name}`}
          onClick={() => setPaused(!paused)}
          className="ml-2 min-h-11 min-w-16 text-small font-semibold text-navy motion-reduce:hidden"
        >
          {paused ? "Play" : "Pause"}
        </button>
      </div>
    </div>
  );
}
