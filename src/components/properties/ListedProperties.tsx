"use client";

import { useRef } from "react";
import { listedProperties } from "@/data/mockData";
import { pick, useGlide } from "@/lib/glide";
import { OutlineButton, SectionHeading } from "../ui";
import { PropertyCardHorizontal } from "./PropertyCardHorizontal";

/** §2.5 — carousel perView [1, 1.5, 2, 2.8], peek.before [12,12,20,80], no autoplay, 12 bullets. */
export function ListedProperties() {
  const ref = useRef<HTMLDivElement>(null);
  useGlide(ref, () => ({
    type: "carousel",
    perView: pick([1, 1.5, 2, 2.8]),
    peek: { before: pick([12, 12, 20, 80]), after: pick([0, 0, 0, -80]) },
    gap: 5,
    keyboard: true,
  }));

  return (
    <section className="bg-v-white-97 pb-12 md:pb-24">
      <div className="container">
        <SectionHeading
          outline="Pronat"
          title="Pronat e listuara"
          subtitle="Pronat më të fundit të shtuara nga agjentët tanë"
          weight={700}
          titleClassName="max-w-[calc(40px_+_6.5em)]"
        />
      </div>

      <div ref={ref} className="glide listed-properties-carousel">
        {/* xl: track ends 53px short of the edge → 492×298 cards at 1440 (§2.5) */}
        <div className="xl:mr-[53px]">
          <div className="glide__track py-6 md:py-10" data-glide-el="track">
            <ul className="glide__slides">
              {listedProperties.map((p) => (
                <li key={p.id} className="glide__slide">
                  <PropertyCardHorizontal p={p} />
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="container mt-4 flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
          <div className="glide__bullets listed-properties-bullets flex gap-2" data-glide-el="controls[nav]">
            {listedProperties.map((p, i) => (
              <button
                key={p.id}
                type="button"
                className="glide__bullet c21-bullet"
                data-glide-dir={`=${i}`}
                aria-label={`Prona ${i + 1}`}
              />
            ))}
          </div>
          <OutlineButton href="/properties" tone="black">
            Shikoni të gjitha pronat
          </OutlineButton>
        </div>
      </div>
    </section>
  );
}
