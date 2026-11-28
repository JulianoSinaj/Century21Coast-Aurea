"use client";

import { useState } from "react";
import { mainNav } from "@/data/mockData";
import { CloseIcon, FlagAL, FlagEN } from "./icons";
import { SocialLinks } from "./ui";
import { ThemeButton } from "./ThemeButtons";

/** §2.1c — overlay rgba(0,0,0,.6) + #1A191A panel (400px / 100%), translateX 300ms ease-out. */
export function MenuDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [lang, setLang] = useState<"en" | "sq">("sq");

  return (
    <div
      id="menu-overlay"
      className={`menu-overlay ${open ? "menu-active" : "menu-inactive"}`}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      aria-hidden={!open}
    >
      <aside
        className="menu-content flex flex-col gap-6 md:gap-12"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!open}
      >
        {/* 1. Title + close */}
        <div className="flex items-center justify-between">
          <h5 className="font-barlow font-semibold text-white">Menu</h5>
          <button id="close-menu-icon" type="button" onClick={onClose} aria-label="Mbyll menunë">
            <CloseIcon className="stroke-white text-white" />
          </button>
        </div>

        {/* 2. Mobile-only main links */}
        <nav className="flex flex-col gap-8 border-y border-grey-15 py-8 md:hidden" aria-label="Menuja">
          {mainNav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`font-oakes text-[16px] leading-[18px] ${
                item.href === "/" ? "font-bold text-gold-64" : "text-white"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* 3. Language */}
        <div className="flex flex-col gap-4">
          <h6 className="font-barlow font-semibold text-white">Ndrysho gjuhën</h6>
          <div className="flex gap-5">
            {(
              [
                ["en", "English", FlagEN],
                ["sq", "Shqip", FlagAL],
              ] as const
            ).map(([code, label, Flag]) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                aria-pressed={lang === code}
                className={`flex items-center gap-2 font-barlow text-[18px] font-semibold capitalize leading-[20px] ${
                  lang === code ? "text-gold-64" : "text-white"
                }`}
              >
                <Flag />
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* 4. Theme */}
        <div className="flex flex-col gap-4">
          <h6 className="font-barlow font-semibold text-white">Ndrysho</h6>
          <div className="flex gap-5">
            <ThemeButton mode="light" withLabel />
            <ThemeButton mode="dark" withLabel />
          </div>
        </div>

        {/* 5. Quick links */}
        <div className="mt-auto flex flex-col gap-4">
          <h6 className="font-barlow font-semibold text-white">Quick links</h6>
          <SocialLinks />
        </div>
      </aside>
    </div>
  );
}
