"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";

const styles = {
  // Search bar: label and value share one box, split by a divider from laptops up.
  search: {
    root: "min-w-0 flex-1 lg:border-l lg:border-gray-300 lg:pl-1",
    trigger:
      "rounded-xl border border-gray-200 px-4 py-2 aria-expanded:border-green lg:border-transparent lg:px-3 lg:hover:bg-slate-50",
    label: "text-small font-bold",
    value: "text-body leading-normal",
  },
  // Forms: label on top, value in a bordered box like the other inputs.
  form: {
    root: "",
    trigger: "",
    label: "font-semibold",
    value:
      "mt-1 flex min-h-12 items-center rounded-xl border border-gray-400 bg-white px-4 py-2 text-base 3xl:text-lg",
  },
};

/** Site dropdown. The list is sized to the space on screen and opens upwards when there is more room there. */
export function Select({
  label,
  placeholder,
  value,
  options,
  onChange,
  name,
  variant = "search",
}: {
  label: string;
  /** Shown when nothing is chosen, and offered first in the list to clear the choice. */
  placeholder: string;
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
  name?: string;
  variant?: keyof typeof styles;
}) {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const typed = useRef({ text: "", at: 0 });
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [place, setPlace] = useState({ up: false, maxHeight: 320 });
  const items = ["", ...options];
  const style = styles[variant];

  useEffect(() => {
    if (!open) return;
    const closeOutside = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [open]);

  useEffect(() => {
    if (open) listRef.current?.children[active]?.scrollIntoView({ block: "nearest", behavior: "instant" });
  }, [open, active]);

  function openList() {
    const trigger = triggerRef.current!;
    const measure = () => {
      const box = trigger.getBoundingClientRect();
      const header = document.querySelector("header")?.getBoundingClientRect().bottom ?? 0;
      return { below: window.innerHeight - box.bottom - 20, above: box.top - header - 20 };
    };
    const row = window.innerWidth >= 1920 ? 52 : 44;
    const wanted = Math.min(items.length * row + 20, 480);
    let { below, above } = measure();
    if (Math.max(below, above) < Math.min(wanted, 200)) {
      // Very short screens, such as a phone held sideways: move the field up to make room.
      trigger.scrollIntoView({ block: "start", behavior: "instant" });
      ({ below, above } = measure());
    }
    const up = below < wanted && above > below;
    const space = up ? above : below;
    // When the list has to scroll, cut through a row's text so it is clear that more follows.
    // (8px is the list's own top border and padding.)
    const maxHeight =
      space >= wanted ? wanted : (Math.floor((space - 8) / row - 0.6) + 0.6) * row + 8;
    setPlace({ up, maxHeight: Math.max(row * 1.5, maxHeight) });
    setActive(Math.max(0, items.indexOf(value)));
    setOpen(true);
    trigger.focus();
  }

  function choose(index: number) {
    onChange(items[index]);
    setOpen(false);
  }

  function onKeyDown(e: KeyboardEvent) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        openList();
      }
      return;
    }
    const moves: Record<string, number> = {
      ArrowDown: Math.min(active + 1, items.length - 1),
      ArrowUp: Math.max(active - 1, 0),
      Home: 0,
      End: items.length - 1,
    };
    if (e.key in moves) {
      e.preventDefault();
      setActive(moves[e.key]);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      choose(active);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
    } else if (e.key.length === 1) {
      // Type to jump to a matching option.
      const recent = e.timeStamp - typed.current.at < 700;
      const text = (recent ? typed.current.text : "") + e.key.toLowerCase();
      typed.current = { text, at: e.timeStamp };
      const match = items.findIndex((item) => item.toLowerCase().startsWith(text));
      if (match > 0) setActive(match);
    }
  }

  return (
    <div
      ref={rootRef}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      className={`relative ${style.root}`}
    >
      {name && <input type="hidden" name={name} value={value} />}
      <button
        ref={triggerRef}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-labelledby={`${id}-label ${id}-value`}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
        className={`block w-full text-left ${style.trigger}`}
      >
        <span id={`${id}-label`} className={`block text-navy ${style.label}`}>
          {label}
        </span>
        <span className={`block text-ink ${style.value}`}>
          <span id={`${id}-value`} className="block truncate">
            {value || placeholder}
          </span>
        </span>
      </button>

      {open && (
        <ul
          ref={listRef}
          id={`${id}-list`}
          role="listbox"
          aria-labelledby={`${id}-label`}
          style={{ maxHeight: place.maxHeight }}
          className={`absolute left-0 z-40 w-max max-w-[calc(100vw-2rem)] min-w-full overflow-y-auto overscroll-contain rounded-2xl border border-gray-200 bg-white p-1.5 shadow-[0_12px_40px_rgba(11,27,58,.22)] 3xl:p-2 ${
            place.up ? "bottom-full mb-2" : "top-full mt-2"
          }`}
        >
          {items.map((item, i) => (
            <li
              key={item}
              id={`${id}-${i}`}
              role="option"
              aria-selected={item === value}
              // Keeps focus on the trigger while an option is pressed.
              onMouseDown={(e) => e.preventDefault()}
              onMouseEnter={() => setActive(i)}
              onClick={() => choose(i)}
              className={`flex min-h-11 cursor-pointer items-center rounded-xl px-3.5 py-2 text-body leading-snug 3xl:min-h-13 3xl:px-5 ${
                item && item === value ? "bg-green font-semibold text-white" : i === active ? "bg-slate-100 text-navy" : "text-ink"
              } ${i === active ? "outline-2 -outline-offset-2 outline-gold" : ""}`}
            >
              {item || placeholder}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
