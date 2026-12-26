"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef, useState } from "react";

/** A photo that fills its parent (a `group`, for the hover zoom). A click opens the whole photo, uncropped, on a black screen. */
export function PhotoViewer({ src, alt }: { src: StaticImageData; alt: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  return (
    <>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 55vw, 92vw"
        loading="eager"
        fetchPriority="high"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label="View full photo"
        onClick={() => {
          dialog.current?.showModal();
          setOpen(true);
        }}
        className="absolute inset-0 cursor-zoom-in rounded-[inherit] focus-visible:-outline-offset-4"
      />

      {/* Esc and the phone's back button close it too; the browser handles both. */}
      <dialog
        ref={dialog}
        aria-label={alt}
        onClose={() => setOpen(false)}
        onClick={() => dialog.current?.close()}
        className="h-dvh max-h-none w-full max-w-none cursor-zoom-out overflow-hidden bg-black backdrop:bg-black"
      >
        {open && <Image src={src} alt={alt} fill sizes="100vw" loading="eager" className="object-contain" />}
        <button
          type="button"
          aria-label="Close photo"
          className="absolute top-3 right-3 grid size-12 place-items-center rounded-full bg-black/65 text-white hover:bg-white/25 sm:top-5 sm:right-5 3xl:size-14"
        >
          <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
            <path d="M5 5l14 14M19 5 5 19" />
          </svg>
        </button>
      </dialog>
    </>
  );
}
