"use client";

import { useRef, useState } from "react";
import { testimonialImages, testimonials } from "@/data/mockData";
import { pick, useGlide } from "@/lib/glide";
import { QuoteIcon } from "./icons";

/**
 * §2.12 — illustration left (40%), message right (58%, line-clamp 4) + name slider
 * (perView [1.5,2,3,3.2], gap 30). Clicking a name moves the slider and swaps the message.
 */
export function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const glide = useGlide(
    ref,
    () => ({
      type: "slider",
      perView: pick([1.5, 2, 3, 3.2]),
      peek: { before: 0, after: 0 },
      gap: 30,
      keyboard: true,
    }),
    (i) => {
      setActive(i);
      setExpanded(false);
    },
  );

  return (
    <section className="relative overflow-hidden py-12 md:min-h-[444px] md:py-16">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={testimonialImages.light}
        alt=""
        loading="lazy"
        className="absolute left-0 top-[45%] h-[55%] w-[60%] object-cover dark:hidden sm:top-0 sm:h-full sm:w-[40%]"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={testimonialImages.dark}
        alt=""
        loading="lazy"
        className="absolute left-0 top-[45%] hidden h-[55%] w-[60%] object-cover dark:block sm:top-0 sm:h-full sm:w-[40%]"
      />

      <div className="container relative flex justify-end">
        <div className="w-full sm:w-[58%] lg:pr-40">
          <h2 className="heading-1 font-barlow font-extrabold text-gold-64">Përshtypje</h2>

          <div className="relative mt-4">
            <QuoteIcon className="absolute -top-4 right-0 opacity-50 md:opacity-100" />
            <h5
              className={`relative font-barlow font-bold text-v-text ${expanded ? "" : "line-clamp-4"}`}
              aria-live="polite"
            >
              {testimonials[active].message}
            </h5>
          </div>
          <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            className="mt-3 font-oakes text-[16px] leading-6 text-v-text underline-offset-4 hover:underline"
          >
            {expanded ? "Lexo më pak" : "Lexo më shumë"}
          </button>

          <div ref={ref} className="glide testimonial-slider mt-8">
            <div className="glide__track" data-glide-el="track">
              <ul className="glide__slides">
                {testimonials.map((t, i) => (
                  <li
                    key={t.name}
                    className={`glide__slide testimonial-slide cursor-pointer ${i === active ? "is-active" : ""}`}
                    onClick={() => glide.current?.go(`=${i}`)}
                  >
                    <div className="t-line h-px w-full" />
                    <span className="t-name mt-3 block text-[16px] font-bold leading-[18px]">{t.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
