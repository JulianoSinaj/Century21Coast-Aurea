"use client";

import { useState } from "react";
import { FiltersIcon, MapPinIcon, SearchIcon } from "../icons";
import { AdvancedFiltersPanel } from "./AdvancedFiltersPanel";

const tabCls =
  "cursor-pointer px-4 py-1 font-barlow text-[20px] font-semibold leading-[30px] text-white transition-colors hover:bg-gold-55 xs:!text-[18px]";

/** §2.2 tabs (glass, radio sale/rent + 2 links) and the 720×124 glass search box. */
export function HeroSearch() {
  const [business, setBusiness] = useState<"sale" | "rent">("sale");
  const [filtersOpen, setFiltersOpen] = useState(false);

  return (
    <form action="/properties" method="get" className="flex w-full flex-col items-center">
      {/* Tabs */}
      <div className="bussines-types glass mt-6 flex w-fit gap-3 p-3">
        {(
          [
            ["sale", "Shitje"],
            ["rent", "Qira"],
          ] as const
        ).map(([value, label]) => (
          <label key={value} className={`${tabCls} ${business === value ? "bg-gold-55" : ""}`}>
            <input
              type="radio"
              name="business_type"
              value={value}
              checked={business === value}
              onChange={() => setBusiness(value)}
              className="sr-only"
            />
            {label}
          </label>
        ))}
        <a href="/sell-property" className={tabCls}>
          Shit Pronen
        </a>
        <a href="/properties?viewMode=map" className={`${tabCls} hidden md:block`}>
          Kerko ne harte
        </a>
      </div>

      {/* Search container */}
      <div className="glass relative w-full max-w-[720px] px-4 pb-9 pt-6 md:px-8 md:py-6">
        <div className="hp-input items-center">
          <input
            type="text"
            name="q"
            aria-label="Kërko"
            placeholder="Kërko sipas qytetit, shtetit ose ID-së së Listës"
            className="w-full min-w-0 bg-transparent font-oakes text-[16px] leading-[18px] text-white outline-none placeholder:text-gray-400 md:w-[65%]"
          />
          <div className="flex shrink-0 items-center gap-4">
            <a
              href="/properties"
              aria-label="Kërkim i avancuar"
              className="advanced-filters-button hidden text-white md:block"
            >
              <FiltersIcon />
            </a>
            <button
              type="submit"
              className="flex h-[50px] items-center gap-2 whitespace-nowrap bg-gold-55 p-4 font-urbanist text-[14px] font-medium leading-[15px] text-white md:px-5"
            >
              <SearchIcon />
              <span className="hidden md:inline">Gjej Pronen</span>
              <span className="sr-only md:hidden">Gjej Pronen</span>
            </button>
          </div>
        </div>

        {/* Mobile links (< md) */}
        <div className="mt-4 flex items-center justify-between font-oakes text-[16px] leading-[18px] text-white md:hidden">
          <a href="/properties?viewMode=map" className="flex items-center gap-2">
            <MapPinIcon /> Kërko në hartë
          </a>
          <button
            type="button"
            onClick={() => setFiltersOpen((o) => !o)}
            aria-expanded={filtersOpen}
            aria-controls="advanced-filters-mobile"
            className="flex items-center gap-2"
          >
            <FiltersIcon width={18} height={18} /> Kërkim i avancuar
          </button>
        </div>

        <AdvancedFiltersPanel open={filtersOpen} onClose={() => setFiltersOpen(false)} />
      </div>
    </form>
  );
}
