"use client";

import { useRef, useState } from "react";
import { heroSlides } from "@/data/mockData";
import { useGlide } from "@/lib/glide";
import { ThemeButton } from "../ThemeButtons";
import { CategoryStrip } from "./CategoryStrip";
import { HeroSearch } from "./HeroSearch";

/** §2.2 — full-bleed Glide slider (5000ms / 800ms), 40% bottom gradient (::before, ≥660px). */
export function Hero() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  useGlide(
    sliderRef,
    () => ({
      type: "slider",
      autoplay: 5000,
      perView: 1,
      gap: 0,
      bound: true,
      keyboard: true,
      animationDuration: 800,
      animationTimingFunc: "cubic-bezier(0.165, 0.84, 0.44, 1)",
    }),
    setIndex,
  );

  const total = heroSlides.length;
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section className="homepage_entry-section relative flex flex-col bg-black md:h-screen md:overflow-hidden md:justify-center md:gap-24">
      {/* Background slider */}
      <div ref={sliderRef} className="glide entry-image-slider absolute inset-0 h-full w-full">
        <div className="glide__track h-full" data-glide-el="track">
          <ul className="glide__slides h-full">
            {heroSlides.map((s, i) => (
              <li key={s.src} className="glide__slide h-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={s.src}
                  alt={s.alt}
                  /* brightness: placeholder photos are lighter than the site's originals — drop with real assets */
                  className="h-full w-full object-cover brightness-[.7]"
                  fetchPriority={i === 0 ? "high" : "auto"}
                  draggable={false}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Title + search */}
      <div className="container relative z-[4] flex flex-col items-center pt-[150px] md:pb-[110px] md:pt-[116px]">
        <h1 className="max-w-[366px] text-center font-barlow font-extrabold text-white md:max-w-[720px]">
          Zbuloni <span className="text-gold-64">pronën tuaj të ëndrrave</span>
        </h1>
        <HeroSearch />
      </div>

      {/* Vertical slide indicator (≥md) */}
      <div className="absolute left-16 top-1/2 z-[5] hidden -translate-y-1/2 flex-col items-center gap-3 md:inline-flex">
        <h6 className="font-barlow text-white">{pad(index + 1)}</h6>
        <div className="relative h-[100px] w-[2px] bg-gray-400">
          <div
            className="absolute left-1/2 top-0 w-[3px] -translate-x-1/2 bg-gold-64 transition-[height] duration-400 ease-std"
            style={{ height: `${((index + 1) / total) * 100}%` }}
          />
        </div>
        <h6 className="font-barlow text-white">{pad(total)}</h6>
      </div>

      {/* Light / Dark (≥md) */}
      <div className="absolute right-10 top-1/2 z-[5] hidden -translate-y-1/2 flex-col gap-3 md:flex">
        <ThemeButton mode="light" />
        <ThemeButton mode="dark" />
      </div>

      <CategoryStrip />
    </section>
  );
}
