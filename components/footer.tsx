import Link from "next/link";
import { founder, navLinks } from "./data";
import { Logo } from "./logo";

export function Footer() {
  return (
    <footer>
      <div className="container-main flex flex-col items-center gap-6 py-8 xl:flex-row xl:justify-between">
        <Logo />
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-[clamp(1rem,1.5vw,2.5rem)] text-nav">
          {navLinks.map(({ label, href }) => (
            <Link key={href} href={href} className="py-2.5 font-medium whitespace-nowrap text-navy hover:text-green">
              {label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="bg-green py-4 text-center text-small text-white">
        <div className="container-main">
          <div>Telangana RERA Registration No. {founder.rera}</div>
          <div>© 2026 Grow More Global – GMG Realty. All Rights Reserved.</div>
        </div>
      </div>
    </footer>
  );
}
