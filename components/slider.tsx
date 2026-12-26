"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const SLIDE_EVERY_MS = 3000;

/** Distance between two cards, and the last position the list can scroll to. */
function measure(list: HTMLUListElement) {
  const [first, second] = list.children as unknown as HTMLElement[];
  const step = second.offsetLeft - first.offsetLeft;
  return { step, last: Math.round((list.scrollWidth - list.clientWidth) / step) };
}

function goTo(list: HTMLUListElement | null, position: number) {
  list?.scrollTo({ left: position * measure(list).step });
}

function Arrow({ label, path, onClick }: { label: string; path: string; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid size-11 shrink-0 place-items-center rounded-full border border-gray-300 bg-white text-navy transition-colors hover:border-green hover:bg-green hover:text-white 3xl:size-13"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-5 3xl:size-6">
        <path d={path} />
      </svg>
    </button>
  );
}

/** A row of cards that moves one card at a time, by itself, by swipe, or with the dots and arrows. */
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
  const [held, setHeld] = useState(false); // mouse or finger on it, or keyboard focus inside it

  // Runs again after every move, so a swipe or a click restarts the wait.
  useEffect(() => {
    if (held || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      const el = list.current;
      if (!el || document.hidden) return;
      const { top, bottom } = el.getBoundingClientRect();
      if (bottom < 0 || top > innerHeight) return;
      const { last } = measure(el);
      if (last > 0) goTo(el, index >= last ? 0 : index + 1);
    }, SLIDE_EVERY_MS);
    return () => clearInterval(timer);
  }, [index, held]);

  /** One card back or forward. Past either end it continues from the other one. */
  function move(by: 1 | -1) {
    const el = list.current;
    if (!el) return;
    const { last } = measure(el);
    const next = index + by;
    goTo(el, next < 0 ? last : next > last ? 0 : next);
  }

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
        className={`mt-2 flex items-center justify-center sm:gap-2 ${count <= onTablet ? "sm:hidden" : ""} ${count <= onLaptop ? "lg:hidden" : "lg:flex"}`}
      >
        <Arrow label={`${name}: previous`} path="m15 5-7 7 7 7" onClick={() => move(-1)} />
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
        <Arrow label={`${name}: next`} path="m9 5 7 7-7 7" onClick={() => move(1)} />
      </div>
    </div>
  );
}
