import type { SVGProps } from "react";
import type { CategoryIcon, SocialKey } from "@/data/mockData";

type P = SVGProps<SVGSVGElement>;

export const SearchIcon = (p: P) => (
  <svg width="17" height="18" viewBox="0 0 17 18" fill="none" aria-hidden {...p}>
    <circle cx="7.5" cy="7.5" r="6.5" stroke="currentColor" strokeWidth="1.6" />
    <path d="M12.3 12.6 16 16.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

export const FiltersIcon = (p: P) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden {...p}>
    <path d="M3 6h11M18 6h3M3 12h3M10 12h11M3 18h9M16 18h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="16" cy="6" r="2" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="8" cy="12" r="2" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="14" cy="18" r="2" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

export const ArrowRight = (p: P) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden {...p}>
    <path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" />
  </svg>
);

export const ArrowUpRight = (p: P) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden {...p}>
    <path d="M7 17 17 7M8 7h9v9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" />
  </svg>
);

export const EyeIcon = (p: P) => (
  <svg viewBox="0 0 20 20" fill="none" aria-hidden {...p}>
    <path d="M1.5 10S4.6 4 10 4s8.5 6 8.5 6-3.1 6-8.5 6S1.5 10 1.5 10Z" stroke="currentColor" strokeWidth="1.3" />
    <circle cx="10" cy="10" r="2.6" stroke="currentColor" strokeWidth="1.3" />
  </svg>
);

export const PinIcon = (p: P) => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden {...p}>
    <path d="M8 15s5-4.6 5-8.5A5 5 0 0 0 3 6.5C3 10.4 8 15 8 15Z" stroke="currentColor" strokeWidth="1.2" />
    <circle cx="8" cy="6.5" r="1.8" stroke="currentColor" strokeWidth="1.2" />
  </svg>
);

export const AreaIcon = (p: P) => (
  <svg viewBox="0 0 20 20" fill="none" aria-hidden {...p}>
    <path d="M3 8V3h5M17 12v5h-5M3 3l5.5 5.5M17 17l-5.5-5.5M12 3h5v5M8 17H3v-5" stroke="currentColor" strokeWidth="1.3" />
  </svg>
);

export const BedIcon = (p: P) => (
  <svg viewBox="0 0 20 20" fill="none" aria-hidden {...p}>
    <path d="M2 16V5M2 12h16v4M18 12V9.5A2.5 2.5 0 0 0 15.5 7H9v5" stroke="currentColor" strokeWidth="1.3" />
    <circle cx="5.5" cy="9" r="1.6" stroke="currentColor" strokeWidth="1.3" />
  </svg>
);

export const BuildingIcon = (p: P) => (
  <svg viewBox="0 0 20 20" fill="none" aria-hidden {...p}>
    <path d="M3 18V3h9v15M12 8h5v10M1.5 18h17M6 6h3M6 9h3M6 12h3M14.5 11h0M14.5 14h0" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
);

export const CloseIcon = (p: P) => (
  <svg width="21" height="22" viewBox="0 0 21 22" fill="none" aria-hidden {...p}>
    <path d="M1.5 1.5l18 19M19.5 1.5l-18 19" strokeWidth="2" stroke="currentColor" />
  </svg>
);

export const HamburgerIcon = (p: P) => (
  <svg width="30" height="10" viewBox="0 0 30 10" fill="none" aria-hidden {...p}>
    <path d="M0 1h30M0 9h30" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export const SunIcon = (p: P) => (
  <svg width="21" height="21" viewBox="0 0 21 21" fill="none" aria-hidden {...p}>
    <circle cx="10.5" cy="10.5" r="4" stroke="currentColor" strokeWidth="1.4" />
    <path d="M10.5 1v2.2M10.5 17.8V20M1 10.5h2.2M17.8 10.5H20M3.8 3.8l1.5 1.5M15.7 15.7l1.5 1.5M3.8 17.2l1.5-1.5M15.7 5.3l1.5-1.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

export const MoonIcon = (p: P) => (
  <svg width="21" height="21" viewBox="0 0 21 21" fill="none" aria-hidden {...p}>
    <path d="M18.5 12.6A8 8 0 1 1 8.4 2.5a6.3 6.3 0 0 0 10.1 10.1Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
  </svg>
);

export const QuoteIcon = (p: P) => (
  <svg width="96" height="72" viewBox="0 0 96 72" fill="none" aria-hidden {...p}>
    <path d="M0 72V40C0 18 10 5 30 0l4 8C22 12 17 20 16 32h18v40H0Zm52 0V40c0-22 10-35 30-40l4 8c-12 4-17 12-18 24h18v40H52Z" fill="#BEAF87" fillOpacity=".25" />
  </svg>
);

export const MapPinIcon = (p: P) => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden {...p}>
    <path d="M9 17s6-5.2 6-9.6A6 6 0 0 0 3 7.4C3 11.8 9 17 9 17Z" stroke="currentColor" strokeWidth="1.4" />
    <circle cx="9" cy="7.4" r="2.2" stroke="currentColor" strokeWidth="1.4" />
  </svg>
);

/* ---------------- Social (15×15) ---------------- */
export const SocialIcon = ({ name, ...p }: P & { name: SocialKey }) => {
  if (name === "facebook")
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
        <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V22h3.4Z" />
      </svg>
    );
  if (name === "instagram")
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden {...p}>
        <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="2" />
        <circle cx="17.4" cy="6.6" r="1.2" fill="currentColor" />
      </svg>
    );
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4V9.5Z" />
    </svg>
  );
};

/* ---------------- Flags ---------------- */
export const FlagEN = (p: P) => (
  <svg width="24" height="16" viewBox="0 0 60 40" aria-hidden {...p}>
    <rect width="60" height="40" fill="#012169" />
    <path d="M0 0l60 40M60 0 0 40" stroke="#fff" strokeWidth="8" />
    <path d="M0 0l60 40M60 0 0 40" stroke="#C8102E" strokeWidth="3" />
    <path d="M30 0v40M0 20h60" stroke="#fff" strokeWidth="12" />
    <path d="M30 0v40M0 20h60" stroke="#C8102E" strokeWidth="7" />
  </svg>
);

export const FlagAL = (p: P) => (
  <svg width="24" height="16" viewBox="0 0 24 16" aria-hidden {...p}>
    <rect width="24" height="16" fill="#E41E20" />
    <path
      d="M12 3.2 10.9 4.6 9 3.8l.5 1.6-2.2.2 1.5 1.2-1.9 1 2 .5-.8 1.6 1.8-.6.6 1.8 1-1.5.5 2.2.5-2.2 1 1.5.6-1.8 1.8.6-.8-1.6 2-.5-1.9-1 1.5-1.2-2.2-.2.5-1.6-1.9.8Z"
      fill="#000"
    />
  </svg>
);

/* ---------------- Category icons (gold thin line, 50×40) ---------------- */
const catPaths: Record<CategoryIcon, string> = {
  villa: "M3 37h44M6 37V19L25 6l19 13v18M14 37V26h9v11M29 24h9v7h-9zM1 21 25 4l24 17",
  apartment: "M8 37V4h22v33M30 14h12v23M4 37h42M13 9h4M21 9h4M13 15h4M21 15h4M13 21h4M21 21h4M13 27h4M21 27h4M34 19h4M34 25h4M34 31h4M17 37v-5h4v5",
  land: "M2 33c8-6 14-6 22-2s14 4 24-3M2 38h46M7 26l6-8 6 8M30 22l5-7 6 8M24 15V5l7 3-7 3",
  shop: "M5 16h40l-3-10H8L5 16Zm0 0c0 3 2.5 5 5 5s5-2 5-5c0 3 2.5 5 5 5s5-2 5-5c0 3 2.5 5 5 5s5-2 5-5c0 3 2.5 5 5 5s5-2 5-5M8 21v16h34V21M14 37V27h9v10M28 27h9v6h-9zM3 37h44",
  office: "M6 37V9h24v28M30 17h14v20M3 37h44M11 14h4M21 14h4M11 20h4M21 20h4M11 26h4M21 26h4M35 23h4M35 29h4M15 37v-5h6v5",
  house: "M4 20 25 5l21 15M9 17v20h32V17M20 37V26h10v11M3 37h44",
  warehouse: "M3 37V15L25 5l22 10v22M10 37V21h30v16M10 26h30M10 31h30M1 37h48",
  garage: "M4 37V15L25 5l21 10v22M11 37V21h28v16M11 25h28M11 29h28M11 33h28M2 37h46",
  hotel: "M8 37V6h34v31M4 37h42M14 11h4M23 11h4M32 11h4M14 17h4M23 17h4M32 17h4M14 23h4M32 23h4M21 37V28h8v9M19 2h12",
};

export const CategoryGlyph = ({ name, ...p }: P & { name: CategoryIcon }) => (
  <svg width="50" height="40" viewBox="0 0 50 40" fill="none" aria-hidden {...p}>
    <path d={catPaths[name]} stroke="#A19276" strokeWidth="1.2" strokeLinejoin="round" />
  </svg>
);
