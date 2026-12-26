"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { serviceId, services } from "./content";
import { Icon } from "./icons";

const links = [
  { title: "All Services", icon: "layers" as const, href: "/services" },
  ...services.map(({ title, icon }) => ({ title, icon, href: `/services#${serviceId(title)}` })),
];

/** Services in the navbar: a floating panel on laptops and up, an expanding list in the mobile menu. */
export function ServicesMenu({
  label,
  current,
  mobile = false,
  onNavigate,
  className,
}: {
  label: string;
  current: boolean;
  mobile?: boolean;
  onNavigate?: () => void;
  className: string;
}) {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const openedByHover = useRef(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open || mobile) return;
    const closeOutside = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [open, mobile]);

  function toggle() {
    // The mouse has just opened the panel on its way to this click, so keep it open.
    if (openedByHover.current) openedByHover.current = false;
    else setOpen(!open);
  }

  const desktopEvents = {
    onPointerEnter: (e: React.PointerEvent) => {
      if (e.pointerType !== "mouse" || open) return;
      openedByHover.current = true;
      setOpen(true);
    },
    onPointerLeave: (e: React.PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      openedByHover.current = false;
      setOpen(false);
    },
    onBlur: (e: React.FocusEvent) => {
      if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
    },
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key !== "Escape" || !open) return;
      openedByHover.current = false;
      setOpen(false);
      triggerRef.current?.focus();
    },
  };

  return (
    <div ref={rootRef} {...(mobile ? {} : desktopEvents)} className={mobile ? "" : "relative flex items-center self-stretch"}>
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={`${id}-panel`}
        aria-current={current ? "page" : undefined}
        onClick={toggle}
        className={`flex items-center gap-[0.35em] ${mobile ? "w-full justify-between text-left" : ""} ${className}`}
      >
        {label}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.4}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={`shrink-0 transition-transform duration-200 ${mobile ? "size-[1.25em]" : "size-[1em]"} ${open ? "rotate-180" : ""}`}
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      <ul
        id={`${id}-panel`}
        hidden={!open}
        className={
          mobile
            ? "border-b border-gray-100 bg-slate-50 px-2 py-2"
            : "absolute top-full left-0 max-h-[calc(100dvh-var(--header-height)-1rem)] w-max max-w-[calc(100vw-2rem)] min-w-full overflow-y-auto rounded-b-2xl border border-gray-200 bg-white p-2 shadow-[0_12px_40px_rgba(11,27,58,.22)] 3xl:p-3"
        }
      >
        {links.map(({ title, icon, href }) => (
          <li key={href}>
            <Link
              href={href}
              onClick={() => {
                openedByHover.current = false;
                setOpen(false);
                onNavigate?.();
              }}
              className="flex min-h-11 items-center gap-3 rounded-xl px-3 py-2 font-medium text-navy hover:bg-slate-100 hover:text-green focus-visible:-outline-offset-2 3xl:min-h-13 3xl:px-4"
            >
              <Icon name={icon} className="size-[1.4em] text-gold" />
              {title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
