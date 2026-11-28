"use client";

import { useEffect, useRef, useState } from "react";
import { CloseIcon } from "../icons";

const ZONES = [
  "Tiranë", "Durrës", "Vlorë", "Sarandë", "Shkodër", "Pogradec", "Golem", "Himarë",
  "Korçë", "Elbasan", "Fier", "Berat", "Lezhë", "Shëngjin", "Ksamil", "Dhërmi",
];

const fieldCls =
  "h-10 w-full bg-white/[.06] p-2 font-oakes text-[16px] leading-[18px] text-white outline-none placeholder:text-gray-400";

/**
 * §3.4 mobile "Filtra" panel — #1A191A, p-4, width calc(100% - 24px), top 100%, z 23.
 * Opens with scale(0→1) + opacity 400ms ease-in-out, transform-origin 62% -50px.
 */
export function AdvancedFiltersPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <div
      id="advanced-filters-mobile"
      className={`advanced-filters-mobile absolute left-3 top-full z-[23] w-[calc(100%-24px)] bg-grey-10 p-4 md:hidden ${
        open ? "is-open" : ""
      }`}
      aria-hidden={!open}
      inert={!open}
    >
      <div className="mb-4 flex items-center justify-between">
        <span className="font-barlow text-[20px] font-semibold leading-[24px] text-white">Filtra</span>
        <button type="button" onClick={onClose} aria-label="Mbyll filtrat" className="text-white">
          <CloseIcon width={16} height={16} />
        </button>
      </div>
      <div className="flex flex-col gap-3">
        <ZoneSelect />
        <div className="flex flex-col gap-3">
          <input type="number" name="area_min" placeholder="Sipërfaqe Min" className={fieldCls} />
          <input type="number" name="area_max" placeholder="Sipërfaqe Max" className={fieldCls} />
          <input type="number" name="price_min" placeholder="Çmimi Min" className={fieldCls} />
          <input type="number" name="price_max" placeholder="Çmimi Max" className={fieldCls} />
        </div>
      </div>
    </div>
  );
}

/** Select2 4.0.6 "multiple" equivalent: transparent selection, gold-outline chips, gold highlighted option. */
function ZoneSelect() {
  const [selected, setSelected] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [highlight, setHighlight] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    // capture phase: runs before React re-renders (and detaches) the clicked option
    document.addEventListener("mousedown", onDown, true);
    return () => document.removeEventListener("mousedown", onDown, true);
  }, [open]);

  const options = ZONES.filter(
    (z) => !selected.includes(z) && z.toLowerCase().includes(query.toLowerCase()),
  );
  const add = (z: string) => {
    setSelected((s) => [...s, z]);
    setQuery("");
    setHighlight(0);
  };

  return (
    <div ref={rootRef} className="relative">
      {selected.map((z) => (
        <input key={z} type="hidden" name="zones[]" value={z} />
      ))}
      <div
        className="flex min-h-10 w-full flex-wrap items-center gap-1 bg-white/[.06] p-2"
        onClick={() => setOpen(true)}
      >
        {selected.map((z) => (
          <span key={z} className="zone-chip flex items-center gap-1 px-1.5 font-oakes text-[14px] leading-[18px]">
            <button
              type="button"
              aria-label={`Hiq ${z}`}
              onClick={(e) => {
                e.stopPropagation();
                setSelected((s) => s.filter((x) => x !== z));
              }}
            >
              ×
            </button>
            {z}
          </span>
        ))}
        <input
          role="combobox"
          aria-expanded={open}
          aria-controls="zone-listbox"
          aria-label="Zona"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
            setHighlight(0);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") setHighlight((h) => Math.min(h + 1, options.length - 1));
            else if (e.key === "ArrowUp") setHighlight((h) => Math.max(h - 1, 0));
            else if (e.key === "Enter" && open && options[highlight]) {
              e.preventDefault();
              add(options[highlight]);
            } else if (e.key === "Escape") setOpen(false);
            else if (e.key === "Backspace" && !query && selected.length) setSelected((s) => s.slice(0, -1));
          }}
          placeholder={selected.length ? "" : "Zona"}
          className="h-[18px] min-w-[60px] flex-1 bg-transparent font-oakes text-[16px] leading-[18px] text-white outline-none placeholder:text-gray-400"
        />
      </div>
      {open && options.length > 0 && (
        <ul
          id="zone-listbox"
          role="listbox"
          className="absolute left-0 right-0 top-full z-50 max-h-52 overflow-auto bg-white font-oakes text-[16px] text-black dark:bg-v-gray-08 dark:text-white"
        >
          {options.map((z, i) => (
            <li
              key={z}
              role="option"
              aria-selected={i === highlight}
              onMouseEnter={() => setHighlight(i)}
              onMouseDown={(e) => {
                e.preventDefault();
                add(z);
              }}
              className={`cursor-pointer px-2 py-1.5 ${i === highlight ? "bg-gold-64 text-white" : ""}`}
            >
              {z}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
