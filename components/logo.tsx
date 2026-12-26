import Image from "next/image";
import mark from "@/public/images/logo-mark.png";

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <Image
        src={mark}
        alt=""
        sizes="(min-width: 1920px) 220px, 140px"
        loading="eager"
        className="h-[clamp(46px,1.5rem+2.5vw,100px)] w-auto"
      />
      <span className="text-[clamp(1.25rem,0.9rem+0.75vw,2.25rem)] leading-none whitespace-nowrap">
        <span className="block text-[1em] font-extrabold text-navy">
          GMG REALTY
        </span>
        <span className="mt-[0.5em] block text-[0.55em] font-medium tracking-[0.08em] text-navy">
          GROW MORE GLOBAL
        </span>
      </span>
    </span>
  );
}
