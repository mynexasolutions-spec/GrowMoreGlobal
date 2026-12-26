"use client";

import { useEffect } from "react";

const EASE = "cubic-bezier(0.2, 0.7, 0.2, 1)";

/**
 * Plays the scroll animations of the whole site, once per element:
 * - data-reveal: fades and rises into place. data-reveal="children" does so one child after another.
 * - data-draw: a line that draws itself, inside a data-reveal element.
 * - data-count: a number such as "250+" that counts up.
 * Without JavaScript, or when the visitor prefers less motion, everything simply stays visible.
 */
export function Motion() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const seen = new WeakSet<Element>();
    // Waiting elements: what to run when they come into view, and how to skip straight to the end.
    const waiting = new Map<Element, { play: () => void; skip: () => void }>();
    const rise = matchMedia("(min-width: 640px)").matches ? 24 : 12;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          waiting.get(target)?.play();
          waiting.delete(target);
        }
      },
      // The tall top margin includes everything already scrolled past, so a fast scroll leaves nothing hidden.
      { rootMargin: "1000000px 0px -8% 0px" },
    );

    function hold(el: Element, frames: Keyframe[], duration: number, delay: number) {
      const animation = el.animate(frames, { duration, delay, easing: EASE, fill: "backwards" });
      animation.pause();
      return animation;
    }

    function reveal(el: HTMLElement) {
      const parts = el.dataset.reveal === "children" ? [...el.children] : [el];
      const animations = [
        ...parts.map((part, i) =>
          hold(part, [{ opacity: 0, transform: `translateY(${rise}px)` }, { opacity: 1, transform: "none" }], 600, Math.min(i, 5) * 90),
        ),
        ...[...el.querySelectorAll("[data-draw]")].map((line) =>
          hold(line, [{ transform: "scaleX(0)" }, { transform: "none" }], 700, 250),
        ),
      ];
      return {
        play: () => animations.forEach((a) => a.play()),
        skip: () => animations.forEach((a) => a.cancel()),
      };
    }

    function count(el: HTMLElement) {
      const text = el.textContent ?? "";
      const total = parseInt(text, 10);
      const show = (n: number) => (el.textContent = text.replace(/^\d+/, String(n)));
      show(0);
      return {
        play: () => {
          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min(Math.max(now - start, 0) / 1400, 1);
            show(Math.round(total * (1 - (1 - progress) ** 3)));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        },
        skip: () => show(total),
      };
    }

    function scan(firstLoad: boolean) {
      for (const el of document.querySelectorAll<HTMLElement>("[data-reveal], [data-count]")) {
        if (seen.has(el)) continue;
        seen.add(el);
        const counts = el.dataset.count !== undefined;
        const { top, bottom } = el.getBoundingClientRect();
        // Already on screen when the site opens: hiding it again would flicker.
        if (firstLoad && !counts && top < innerHeight && bottom > 0) continue;
        waiting.set(el, counts ? count(el) : reveal(el));
        observer.observe(el);
      }
    }

    function skipAll() {
      waiting.forEach(({ skip }) => skip());
      waiting.clear();
      observer.disconnect();
    }

    scan(true);
    // Pages opened later, and parts that arrive late.
    const changes = new MutationObserver((records) => {
      if (records.some((r) => [...r.addedNodes].some((n) => n instanceof Element))) scan(false);
    });
    changes.observe(document.body, { childList: true, subtree: true });
    addEventListener("beforeprint", skipAll);

    return () => {
      changes.disconnect();
      removeEventListener("beforeprint", skipAll);
      skipAll();
    };
  }, []);

  return null;
}
