"use client";

import { useRef } from "react";
import { citySlides, cityImagesBg } from "@/data/mockData";
import { gapFor, pick, useGlide } from "@/lib/glide";
import { OutlineButton } from "./ui";

/**
 * §2.7 — container with pr-0 so the slider bleeds off the right edge.
 * Glide slider: autoplay 1000ms, perView [1,2,3,4], peek.after = -[-40,350,350,350], gap [16,26].
 */
export function CitySlider() {
  const ref = useRef<HTMLDivElement>(null);
  useGlide(ref, () => ({
    type: "slider",
    autoplay: 1000,
    perView: pick([1, 2, 3, 4]),
    peek: { before: 0, after: -pick([-40, 350, 350, 350]) },
    gap: gapFor([16, 26]),
    bound: true,
    keyboard: true,
    animationDuration: 400,
    animationTimingFunc: "cubic-bezier(0.165, 0.84, 0.44, 1)",
  }));

  return (
    <section
      className="relative bg-cover bg-center"
      style={{ backgroundImage: `linear-gradient(rgba(20,20,21,.78), rgba(20,20,21,.78)), url(${cityImagesBg})` }}
    >
      <div className="container relative overflow-hidden !pr-0 pb-4 pt-[60px] md:pb-10 md:pt-[72px]">
        <div className="flex items-start justify-between gap-8 pr-4 sm2:pr-14 lg:pr-20 xl:pr-[104px] 2xl:pr-32">
          <div>
            <h2 className="max-w-6xl font-barlow text-[50px] font-black leading-[57.6px] text-white s:text-[40px] s:leading-[46px] lg:text-[96px] lg:leading-[80px]">
              Edhe më shumë prona pranë jush
            </h2>
            <OutlineButton href="/properties" tone="white" className="mt-8 md:mt-16">
              Eksploroni të gjitha qytetet
            </OutlineButton>
          </div>
          {/* Vertical decorative word */}
          <div aria-hidden className="hidden select-none flex-col items-center font-barlow font-extrabold leading-none md:flex">
            {"CENTURY 21".split("").map((ch, i) => (
              <span key={i} className="h-[30px] text-[28px] text-gold-64">
                {ch}
              </span>
            ))}
          </div>
        </div>

        <div ref={ref} className="glide city-slider mt-4">
          <div className="glide__track py-[45px]" data-glide-el="track">
            <ul className="glide__slides">
              {citySlides.map((c) => (
                <li key={c.name} className="glide__slide">
                  <a
                    href={`/properties?city=${encodeURIComponent(c.name)}`}
                    className="relative block h-[275px] w-full shadow-2xl 2xl:h-[300px]"
                    draggable={false}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={c.image} alt={c.name} loading="eager" draggable={false} className="h-full w-full object-cover" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 text-white">
                      <span className="font-barlow text-[96px] font-extrabold leading-[96px] xs:text-[80px] xs:leading-[80px]">
                        {c.count}+
                      </span>
                      <span className="font-barlow text-[28px] font-semibold leading-[42px] xs:text-[24px]">{c.name}</span>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
