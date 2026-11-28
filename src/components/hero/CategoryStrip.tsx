"use client";

import { useRef } from "react";
import { categories } from "@/data/mockData";
import { pick, useGlide } from "@/lib/glide";
import { CategoryGlyph } from "../icons";

/**
 * §2.3 — 45% / 55% split at the bottom of the hero. The diagonal is a CSS border
 * triangle (110×110, mobile 70×90) in #F7F7F8 — not clip-path — meeting the strip seamlessly.
 */
export function CategoryStrip() {
  const ref = useRef<HTMLDivElement>(null);
  useGlide(ref, () => ({
    type: "carousel",
    autoplay: 5000,
    perView: pick([2, 3, 3, 5]),
    peek: { before: pick([0, 0, -30, -30]), after: 0 },
    gap: 5,
    keyboard: true,
  }));

  return (
    <div className="relative z-[3] mt-[110px] flex w-full md:absolute md:bottom-0 md:left-0 md:mt-0">
      <div className="relative h-[90px] w-[40%] sm:h-[110px] sm:w-[45%]">
        <div className="diag-cut" aria-hidden />
      </div>
      <div className="property-types-slides h-[90px] w-[60%] overflow-hidden bg-v-white-97 pt-4 sm:h-[110px] sm:w-[55%] xl:pl-5 xl:pr-[72px]">
        <div ref={ref} className="glide property-types-slider">
          <div className="glide__track" data-glide-el="track">
            <ul className="glide__slides">
              {categories.map((c) => (
                <li key={c.label} className="glide__slide">
                  <a
                    href={c.href}
                    className="flex h-[74px] flex-col items-center gap-2 sm:h-[94px]"
                    draggable={false}
                  >
                    <CategoryGlyph name={c.icon} className="h-10 w-[50px] shrink-0" />
                    <span className="font-barlow text-[20px] font-semibold uppercase leading-[24px] text-v-text s:text-[16px]">
                      {c.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
