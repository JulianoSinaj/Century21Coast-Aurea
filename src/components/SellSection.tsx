import { sellImage, sellSteps } from "@/data/mockData";
import { OutlineButton } from "./ui";

/**
 * §2.8 — tall image (shadow-3xl, max-h 696, z-10) breaking out of the #252526 panel;
 * H1 with tracking-tighter and a 4px gold rule that slides under the image (xl: -230px).
 */
export function SellSection() {
  return (
    <section className="container relative py-10 md:py-[30px]">
      <div className="relative flex flex-col sm:min-h-[696px] sm:justify-between">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={sellImage}
          alt="Vilë moderne në muzg"
          loading="lazy"
          className="relative z-[10] h-[260px] w-full object-cover shadow-3xl sm:absolute sm:left-0 sm:top-0 sm:h-[696px] sm:max-h-[696px] sm:w-[40%] xl:w-[38%]"
        />

        <div className="mt-8 sm:ml-[46%] sm:mt-0 xl:ml-[44%]">
          <h2 className="heading-1 font-barlow font-extrabold tracking-tighter text-v-text">
            Keni një pronë dhe po mendoni ta shisni?
          </h2>
          <div className="mb-10 mt-6 h-1 w-[90%] bg-gold-64 xl:-ml-[230px] xl:w-[calc(90%+230px)]" />
        </div>

        <div className="relative z-0 flex justify-end bg-grey-15 px-4 py-6 sm:ml-[20%] lg:px-20 lg:py-16">
          <div className="flex w-full flex-col gap-4 sm:w-[70%] sm:gap-6 xl:w-[64%]">
            {sellSteps.map((step, i) => (
              <div key={step} className="flex items-center gap-6">
                <svg viewBox="0 0 88 96" aria-hidden className="h-16 w-[59px] shrink-0 sm:h-24 sm:w-[88px]">
                  <text
                    x="0"
                    y="72"
                    fontSize="64"
                    fontWeight="900"
                    fontFamily="ui-sans-serif, system-ui, sans-serif"
                    fill="transparent"
                    stroke="#BEAF87"
                    strokeWidth="1"
                  >
                    <tspan>{String(i + 1).padStart(2, "0")}</tspan>
                  </text>
                </svg>
                <h4 className="font-barlow font-semibold uppercase text-white">{step}</h4>
              </div>
            ))}
            <OutlineButton href="/sell-property" tone="white" className="mt-2">
              Vlerësoni pronën tuaj
            </OutlineButton>
          </div>
        </div>
      </div>
    </section>
  );
}
