import { Fragment } from "react";
import type { Property } from "@/data/mockData";
import { AreaIcon, BedIcon, BuildingIcon, EyeIcon, PinIcon } from "../icons";
import { Price } from "../ui";

/**
 * §3.1 — featured card (389×320 at 1440). Photo 320px tall + info panel anchored
 * bottom-right (60% sm / 80% mobile). No hover effect by design — only the pointer cursor.
 */
export function PropertyCardOverlay({ p }: { p: Property }) {
  const facilities = [
    { Icon: AreaIcon, label: (<>{p.area} m<sup>2</sup></>) },
    { Icon: BedIcon, label: p.rooms },
    { Icon: BuildingIcon, label: p.type },
  ];

  return (
    <a href={`/property/${p.code}`} aria-label="Property Details" className="relative block w-full shadow-2xl">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={p.images[0]}
        alt={p.title}
        loading="lazy"
        className="h-[320px] w-full object-cover 2xl:aspect-[4/3] 2xl:h-auto"
      />
      <div className="absolute bottom-0 right-0 flex w-[80%] flex-col gap-y-1 bg-white-99 p-3 dark:bg-black sm:w-[60%]">
        <div className="flex items-center justify-between">
          <span className="font-barlow text-[20px] font-semibold uppercase leading-[24px] text-gold-55">{p.code}</span>
          <span className="flex items-center gap-1 font-oakes text-[13px] leading-[15px] text-gold-55">
            <EyeIcon className="h-4 w-4 xl:h-5 xl:w-5" />
            {p.views}
          </span>
        </div>
        <span className="line-clamp-1 font-barlow text-[20px] font-semibold leading-[24px] text-v-text">{p.title}</span>
        <span className="flex items-center gap-x-1 font-oakes text-[13px] leading-[15px] text-grey-60">
          <PinIcon className="h-4 w-4 shrink-0" />
          <span className="line-clamp-1">{p.address}</span>
        </span>
        <div className="flex min-w-0 flex-nowrap items-center gap-y-1 overflow-hidden">
          {facilities.map(({ Icon, label }, i) => (
            <Fragment key={i}>
              {i > 0 && <div className="h-[25px] w-[1px] bg-v-black" />}
              <div
                className={`property-facilities flex items-center gap-x-1 px-[8px] font-urbanist text-[13px] font-medium leading-[15px] text-v-text ${
                  i === 0 ? "pl-0" : ""
                } ${i === facilities.length - 1 ? "min-w-0" : "shrink-0"}`}
              >
                <Icon className="h-4 w-4 shrink-0 xl:h-5 xl:w-5" />
                <span className="truncate whitespace-nowrap [&_sup]:text-[9.75px]">{label}</span>
              </div>
            </Fragment>
          ))}
        </div>
        <Price price={p.price} business={p.business} className="text-v-text" />
      </div>
    </a>
  );
}
