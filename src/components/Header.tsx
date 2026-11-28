"use client";

import { useEffect, useState } from "react";
import { mainNav, siteConfig } from "@/data/mockData";
import { HamburgerIcon } from "./icons";
import { Logo, SocialLinks } from "./ui";
import { MenuDrawer } from "./MenuDrawer";

/** §2.1 — fixed black header: TopBar (≥lg) + navbar (73px) · total 116px desktop / 90px mobile. */
export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("stop-scrolling", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <div className="fixed top-0 z-50 w-full bg-black">
        {/* a) TopBar — desktop only */}
        <div className="container hidden h-[43px] items-end justify-end lg:flex">
          <div className="flex items-center gap-2 font-oakes text-[16px] leading-[18px] text-white">
            <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="mr-2">
              Telefono: {siteConfig.phone}
            </a>
            <span aria-hidden className="mr-2 h-5 w-px bg-white" />
            <SocialLinks />
          </div>
        </div>

        {/* b) Main navbar */}
        <header className="container relative flex items-center justify-between bg-black py-4 md:py-2">
          <Logo />
          <div className="flex items-center" style={{ gap: "1.5vw" }}>
            <nav aria-label="Menuja kryesore" className="hidden lg:flex" style={{ gap: "2vw" }}>
              {mainNav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={item.href === "/" ? "page" : undefined}
                  className={`whitespace-nowrap font-oakes text-[15px] leading-[20px] transition-colors hover:text-gold-64 xl:text-[18px] ${
                    item.href === "/" ? "text-gold-64" : "text-white"
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="menu-overlay"
              className="flex items-center gap-3 whitespace-nowrap text-[16px] uppercase leading-[18px] text-white"
            >
              Menu
              <HamburgerIcon />
            </button>
          </div>
        </header>
      </div>

      <MenuDrawer open={open} onClose={() => setOpen(false)} />
    </>
  );
}
