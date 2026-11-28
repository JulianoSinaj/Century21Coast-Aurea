"use client";

import { useRef } from "react";
import { agents } from "@/data/mockData";
import { gapFor, pick, useGlide } from "@/lib/glide";
import { ArrowUpRight } from "./icons";

/** §2.9 — carousel autoplay 2000ms, perView [1,2,2,5], peek 50/50, gap [16,32]; card 242×450 at 1440. */
export function AgentsCarousel() {
  const ref = useRef<HTMLDivElement>(null);
  useGlide(ref, () => ({
    type: "carousel",
    autoplay: 2000,
    perView: pick([1, 2, 2, 5]),
    peek: { before: 50, after: 50 },
    gap: gapFor([16, 32]),
    keyboard: true,
  }));

  return (
    <section className="flex flex-col items-center gap-4 pt-4 font-barlow md:gap-16 md:pt-24">
      <h2 className="heading-1 text-center font-extrabold text-v-text">Skuadra 21</h2>
      <div ref={ref} className="glide agents-carousel w-full">
        <div className="glide__track" data-glide-el="track">
          <ul className="glide__slides">
            {agents.map((a) => (
              <li key={a.name} className="glide__slide">
                <a href="/agents" className="relative block h-[320px] w-full overflow-hidden md:h-[450px]" draggable={false}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={a.photo}
                    alt={a.name}
                    loading="lazy"
                    draggable={false}
                    className="aspect-[4/3] h-full w-full object-cover"
                  />
                  <div className="absolute bottom-5 left-0 right-0 px-4">
                    <div className="glass flex flex-col gap-4 border border-gray-300 p-5">
                      <div className="flex items-start justify-between gap-2">
                        <h5 className="font-semibold text-white">{a.name}</h5>
                        <ArrowUpRight className="shrink-0 text-white" />
                      </div>
                      <span className="text-[18px] font-semibold leading-[20px] text-white">{a.role}</span>
                    </div>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
