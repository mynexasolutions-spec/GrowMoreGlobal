"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";
import { enquireLink, navLinks } from "./data";
import { Icon } from "./icons";
import { Logo } from "./logo";
import { ServicesMenu } from "./services-menu";

type NavLinksProps = { className: string; mobile?: boolean; onNavigate?: () => void };

function NavItems({ className, mobile, onNavigate, pathname = "" }: NavLinksProps & { pathname?: string }) {
  return navLinks.map(({ label, href }) => {
    // Property detail pages count as part of Properties.
    const current = pathname === href || pathname.startsWith(`${href}/`);
    if (href === "/services") {
      return (
        <ServicesMenu key={href} label={label} current={current} mobile={mobile} onNavigate={onNavigate} className={className} />
      );
    }
    return (
      <Link key={href} href={href} onClick={onNavigate} aria-current={current ? "page" : undefined} className={className}>
        {label}
      </Link>
    );
  });
}

function CurrentNavItems(props: NavLinksProps) {
  return <NavItems {...props} pathname={usePathname()} />;
}

/** The links render at once; the current-page mark follows when the URL is known. */
function NavLinks(props: NavLinksProps) {
  return (
    <Suspense fallback={<NavItems {...props} />}>
      <CurrentNavItems {...props} />
    </Suspense>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 h-(--header-height) bg-white shadow-[0_1px_0_rgba(0,0,0,.08)]"
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <div className="header-main flex h-full items-center justify-between gap-4">
        <Link href="/" aria-label="GMG Realty home" className="flex min-h-11 items-center">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center self-stretch gap-[clamp(0.85rem,1.9vw-0.55rem,2.75rem)] text-menu lg:flex">
          <NavLinks className="border-b-2 border-transparent py-2 font-medium whitespace-nowrap text-navy hover:text-green aria-[current]:border-green aria-[current]:text-green" />
        </nav>

        <a
          href={enquireLink}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-green hidden text-menu whitespace-nowrap xl:inline-flex"
        >
          <Icon name="whatsapp" />
          Enquire Now
        </a>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
          className="inline-flex size-11 items-center justify-center text-navy lg:hidden"
        >
          <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
            <path d={open ? "M5 5l14 14M19 5 5 19" : "M3 6h18M3 12h18M3 18h18"} />
          </svg>
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-var(--header-height))] overflow-y-auto border-t border-gray-200 bg-white pb-6 shadow-xl lg:hidden"
        >
          <div className="container-main flex flex-col">
            <NavLinks
              mobile
              onNavigate={() => setOpen(false)}
              className="border-b border-gray-100 py-3 font-medium text-navy aria-[current]:font-bold aria-[current]:text-green"
            />
            <a href={enquireLink} target="_blank" rel="noopener noreferrer" className="btn btn-green mt-5">
              <Icon name="whatsapp" />
              Enquire Now
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
