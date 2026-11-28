"use client";

import { MoonIcon, SunIcon } from "./icons";
import { useTheme } from "./ThemeProvider";

/** §3.3 — 47×47 glass square, p-3, 1px #414042 border, blur(12px); icon opacity 300ms. */
export function ThemeButton({ mode, withLabel = false }: { mode: "light" | "dark"; withLabel?: boolean }) {
  const { theme, setTheme } = useTheme();
  const active = theme === mode;
  const label = mode === "light" ? "Light Mode" : "Dark Mode";
  const Icon = mode === "light" ? SunIcon : MoonIcon;

  return (
    <button
      type="button"
      onClick={() => setTheme(mode)}
      aria-pressed={active}
      aria-label={label}
      className="flex items-center gap-3 text-white"
    >
      <span className="glass flex h-[47px] w-[47px] items-center justify-center border border-grey-25 p-3">
        <Icon className={`transition-opacity duration-300 ease-std ${active ? "opacity-100" : "opacity-50"}`} />
      </span>
      {withLabel && <span className="font-barlow text-[18px] font-semibold leading-[20px]">{label}</span>}
    </button>
  );
}
