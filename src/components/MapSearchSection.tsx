"use client";

import { useState } from "react";
import { mapCities } from "@/data/mockData";
import { ALBANIA_CITY_POINTS, ALBANIA_OUTLINE, ALBANIA_REGIONS, ALBANIA_VIEWBOX } from "@/data/albaniaMap";
import { OutlineButton } from "./ui";

type CityKey = (typeof mapCities)[number]["key"];

/** §2.6 — dark #262627 section, 2×3 city links (3px #C9BD9C left border), Albania SVG map 351×790. */
export function MapSearchSection() {
  const [city, setCity] = useState<CityKey>("tirana");
  const selectedRegion = mapCities.find((c) => c.key === city)?.region;

  return (
    <section className="container relative overflow-hidden bg-surface-map py-16 md:py-14">
      {/* Decor: abstract lines + giant outline text */}
      <svg
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-0 h-[420px] w-[520px] opacity-60"
        viewBox="0 0 520 420"
        fill="none"
      >
        {Array.from({ length: 9 }, (_, i) => (
          <path
            key={i}
            d={`M-20 ${420 - i * 18} C 120 ${300 - i * 22}, 260 ${430 - i * 10}, 540 ${240 - i * 24}`}
            stroke="#414042"
            strokeWidth="1"
          />
        ))}
      </svg>
      <span
        aria-hidden
        className="stroke-text-dark pointer-events-none absolute bottom-0 left-0 select-none whitespace-nowrap font-barlow text-[64px] font-extrabold leading-[110px] md:text-[128px] md:leading-[220px]"
      >
        Kerko ne harte
      </span>

      <div className="relative z-[2] flex flex-col items-center gap-12 md:flex-row md:items-center md:justify-between">
        <div className="w-full md:w-[55%]">
          <h2 className="heading-1 font-barlow font-extrabold text-white">Kërkoni pronë</h2>
          <p className="mt-2 font-urbanist text-[18px] leading-[20px] text-grey-60">
            Zgjidhni qytetin dhe zbuloni pronat në zonën që ju intereson
          </p>

          <h4 className="mt-12 font-barlow font-extrabold text-white md:mt-16">Qytetet kryesore</h4>
          <p className="mt-2 font-oakes text-[18px] leading-[20px] text-grey-60">
            Qytetet me numrin më të madh të pronave aktive
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4 md:max-w-[560px]">
            {mapCities.map((c) => (
              <button
                key={c.key}
                type="button"
                onClick={() => setCity(c.key)}
                aria-pressed={city === c.key}
                className={`city-link p-4 text-left font-urbanist text-[16px] font-medium leading-[18px] text-white ${
                  city === c.key ? "active-city" : ""
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <OutlineButton href="/properties?viewMode=map" tone="white" className="mt-10">
            Eksploroni të gjitha qytetet
          </OutlineButton>
        </div>

        <svg
          viewBox={ALBANIA_VIEWBOX}
          className="h-[750px] w-auto shrink-0 md:h-[790px] md:w-[351px]"
          role="img"
          aria-label="Harta e Shqipërisë"
        >
          {Object.entries(ALBANIA_REGIONS).map(([key, d]) => {
            const linked = mapCities.find((c) => c.region === key);
            return (
              <path
                key={key}
                d={d}
                className={`transition-colors duration-300 ${key === selectedRegion ? "selected-city" : ""} ${
                  linked ? "cursor-pointer" : ""
                }`}
                fill={key === selectedRegion ? undefined : "transparent"}
                stroke="#BEAF87"
                strokeWidth="0.8"
                onClick={linked ? () => setCity(linked.key) : undefined}
              />
            );
          })}
          <path d={ALBANIA_OUTLINE} fill="none" stroke="#BEAF87" strokeWidth="1.5" />
          {mapCities.map((c) => {
            const [x, y] = ALBANIA_CITY_POINTS[c.key];
            const on = c.key === city;
            return (
              <g key={c.key} className="cursor-pointer" onClick={() => setCity(c.key)}>
                <circle cx={x} cy={y} r={on ? 6 : 4} fill={on ? "#FFFFFF" : "#BEAF87"} />
                <text
                  x={c.key === "durres" ? x - 6 : c.key === "pogradec" ? x - 10 : x + 10}
                  y={c.key === "durres" ? y + 20 : y + 4}
                  textAnchor={c.key === "pogradec" ? "end" : "start"}
                  className="font-urbanist"
                  fontSize="13"
                  fill={on ? "#FFFFFF" : "#97999B"}
                >
                  {c.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </section>
  );
}
