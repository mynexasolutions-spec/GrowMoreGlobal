import type { ReactNode } from "react";

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-small font-semibold tracking-[0.18em] uppercase ${className}`}>{children}</p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  onDark = false,
}: {
  eyebrow: string;
  title: ReactNode;
  text?: string;
  onDark?: boolean;
}) {
  return (
    <div data-reveal className="flex flex-col items-center text-center">
      <div className="flex items-center gap-4">
        <span data-draw className="h-0.5 w-8 origin-right bg-gold sm:w-12" />
        <Eyebrow className={onDark ? "text-gold-light" : "text-green"}>{eyebrow}</Eyebrow>
        <span data-draw className="h-0.5 w-8 origin-left bg-gold sm:w-12" />
      </div>
      <h2 className={`mt-2 ${onDark ? "text-white" : ""}`}>{title}</h2>
      {text && <p className={`mt-3 ${onDark ? "text-gray-100" : ""}`}>{text}</p>}
    </div>
  );
}
