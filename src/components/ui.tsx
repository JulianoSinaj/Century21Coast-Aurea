import Link from "next/link";
import type { ReactNode } from "react";
import { siteConfig, socials, formatPrice, type BusinessType } from "@/data/mockData";
import { ArrowRight, SocialIcon } from "./icons";

/* ------------------------------------------------------------------ */
/* Logo — text stand-in for .logo-img (250×57, max 250×60) §2.1b       */
/* ------------------------------------------------------------------ */
export function Logo({ large = false }: { large?: boolean }) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.brand} ${siteConfig.brandSub}`}
      className={`logo-img flex shrink-0 flex-col justify-center font-barlow leading-none ${
        large ? "w-[320px] max-w-full" : "h-[57px] w-[250px] max-h-[60px] max-w-[250px]"
      }`}
    >
      <span
        className={`whitespace-nowrap font-extrabold tracking-[0.04em] text-gold-64 ${
          large ? "text-[52px]" : "text-[36px]"
        }`}
      >
        {siteConfig.brand}
        <sup className="ml-0.5 align-super text-[0.3em] font-semibold">®</sup>
      </span>
      <span
        className={`self-end pr-[14%] font-medium uppercase tracking-[0.42em] text-white ${
          large ? "mt-2 text-[18px]" : "mt-1 text-[12px]"
        }`}
      >
        {siteConfig.brandSub}
      </span>
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* Social icons (32px round, rgba(255,255,255,.25) border)            */
/* ------------------------------------------------------------------ */
export function SocialLinks({ className = "", size = 32 }: { className?: string; size?: 32 | 38 }) {
  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {socials.map((s) => (
        <li key={s.key}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.label}
            className="social-link"
            style={size === 38 ? { width: 38, height: 38 } : undefined}
          >
            <SocialIcon name={s.key} />
          </a>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Outline buttons §3.3 — 2px border, p 16/24, gap 10, h6 Barlow 600  */
/* ------------------------------------------------------------------ */
export function OutlineButton({
  href,
  children,
  tone,
  className = "",
}: {
  href: string;
  children: ReactNode;
  tone: "white" | "black" | "black-gold";
  className?: string;
}) {
  const toneCls =
    tone === "white"
      ? "border-white text-white"
      : tone === "black"
        ? "border-black text-black dark:border-white dark:text-white"
        : "border-black text-black dark:border-gold-64 dark:text-white";
  return (
    <a
      href={href}
      className={`heading-6 inline-flex w-fit items-center gap-[10px] border-2 px-6 py-4 font-barlow font-semibold ${toneCls} ${className}`}
    >
      {children}
      <ArrowRight className="shrink-0" />
    </a>
  );
}

/* ------------------------------------------------------------------ */
/* Section heading pattern §2.4 / §6.5 rule 3                          */
/* ------------------------------------------------------------------ */
export function SectionHeading({
  outline,
  title,
  subtitle,
  weight = 800,
  as: Tag = "h2",
  titleClassName = "",
}: {
  outline: string;
  title: ReactNode;
  subtitle?: ReactNode;
  weight?: 700 | 800 | 900;
  as?: "h1" | "h2";
  /** e.g. a max-width in em so the title wraps like the measured site */
  titleClassName?: string;
}) {
  const weightCls = weight === 700 ? "font-bold" : weight === 900 ? "font-black" : "font-extrabold";
  return (
    <div className="relative pt-16 md:pt-20 lg:pt-24 xl:pt-32">
      <span
        aria-hidden
        className="stroke-text pointer-events-none absolute left-0 top-0 select-none whitespace-nowrap pl-[40px] font-barlow text-[64px] font-extrabold leading-[130px] md:text-[128px] md:leading-[170px] xl:text-outline"
      >
        {outline}
      </span>
      <span aria-hidden className="absolute left-0 top-0 h-full w-px bg-gold-55" />
      <span
        aria-hidden
        className="absolute left-[40px] top-[60px] h-px w-[200px] bg-gold-55 md:top-[68px] lg:top-[90px] xl:top-[111px]"
      />
      <Tag
        className={`heading-0 relative z-[2] pl-[40px] font-barlow text-v-grey-15 s:text-[36px] s:leading-[46px] ${weightCls} ${titleClassName}`}
      >
        {title}
      </Tag>
      {subtitle && (
        <p className="relative z-[2] pb-8 pl-[40px] pt-2 font-urbanist text-[18px] leading-[20px] text-v-grey-60">
          {subtitle}
        </p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Price §3.1 row 5                                                    */
/* ------------------------------------------------------------------ */
export function Price({
  price,
  business,
  className = "",
}: {
  price: number | null;
  business: BusinessType;
  className?: string;
}) {
  return (
    <h5 className={`font-barlow font-semibold ${className}`}>
      {price == null ? (
        "Çmimi sipas kërkesës"
      ) : (
        <>
          {formatPrice(price)}
          {business === "rent" && <small className="text-[0.8em]">/Muaj</small>}
        </>
      )}
    </h5>
  );
}
