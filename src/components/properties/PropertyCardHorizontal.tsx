"use client";

import { useEffect, useState } from "react";
import type { Property } from "@/data/mockData";
import { AreaIcon, BedIcon, EyeIcon } from "../icons";
import { Price } from "../ui";

/**
 * §3.2 — listed card (492×298 at 1440). Gallery 36% with 3 stacked images crossfading
 * (opacity 400ms, cubic-bezier(.4,0,.2,1)) every 3000ms via setInterval; panel 64%.
 */
export function PropertyCardHorizontal({ p }: { p: Property }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % p.images.length), 3000);
    return () => clearInterval(id);
  }, [p.images.length]);

  const pill = "flex h-8 items-center gap-1 rounded-full px-2 py-[6px] font-urbanist text-[14px] font-medium leading-[20px] text-v-text md:bg-v-white-95 sm:px-[14px]";

  return (
    <a
      href={`/property/${p.code}`}
      aria-label="Property Details"
      className="flex h-[215px] w-full shadow-2xl sm2:h-[252px] xl:h-[298px]"
      draggable={false}
    >
      <div className="relative w-[36%] shrink-0 bg-black">
        {p.images.map((src, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={src}
            src={src}
            alt={i === 0 ? p.title : ""}
            loading="lazy"
            draggable={false}
            className={`absolute inset-0 h-full w-full bg-black object-cover transition-opacity duration-400 ease-std ${
              i === active ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2">
          {p.images.map((_, i) => (
            <span
              key={i}
              className={`h-2 w-2 rounded-full ${i === active ? "button-shadow-active bg-gold-64" : "button-shadow bg-dot"}`}
            />
          ))}
        </div>
      </div>

      <div className="flex w-[64%] flex-col justify-center gap-y-2 bg-white-99 p-2 dark:bg-grey-10 sm:gap-y-3 sm:p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="font-barlow text-[20px] font-semibold uppercase leading-[24px] text-gold-55">{p.code}</span>
          <span className="flex items-center gap-1 font-oakes text-[16px] leading-[18px] text-grey-60">
            <EyeIcon className="h-4 w-4" />
            {p.views}
          </span>
        </div>
        <span className="line-clamp-1 font-barlow text-[20px] font-semibold leading-[24px] text-v-text">{p.title}</span>
        <span className="line-clamp-1 font-oakes text-[16px] leading-[18px] text-grey-60">{p.address}</span>
        <div className="flex flex-wrap gap-1 overflow-hidden">
          <span className={pill}>
            <AreaIcon className="h-4 w-4" />
            {p.area} m<sup className="text-[0.7em]">2</sup>
          </span>
          {p.rooms > 0 && (
            <span className={pill}>
              <BedIcon className="h-4 w-4" />
              {p.rooms}
            </span>
          )}
          <span className={`${pill} rounded-[28px]`}>{p.type}</span>
        </div>
        <div>
          <span className="hidden font-oakes text-[13px] leading-[15px] text-muted sm:block">Cmimi</span>
          <Price price={p.price} business={p.business} className="text-v-black-gold" />
        </div>
      </div>
    </a>
  );
}
