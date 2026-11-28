"use client";

import Glide, { type GlideOptions } from "@glidejs/glide";
import { useEffect, useRef, type RefObject } from "react";

/**
 * Breakpoint logic copied from the site's app.js (§5, §6.4):
 * values are arrays for [<660, <769, <1101, ≥1101] and are read ONCE on load —
 * resizing without a refresh does not recalculate perView / peek.
 */
export const pick = <T,>(arr: [T, T, T, T]): T => {
  const w = window.innerWidth;
  return w < 660 ? arr[0] : w < 769 ? arr[1] : w < 1101 ? arr[2] : arr[3];
};
export const gapFor = ([mobile, desktop]: [number, number]) => (window.innerWidth < 660 ? mobile : desktop);

/** Mounts a Glide instance on `ref` once (client only) and destroys it on unmount. */
export function useGlide(
  ref: RefObject<HTMLElement | null>,
  getOptions: () => GlideOptions,
  onIndex?: (index: number) => void,
) {
  const glideRef = useRef<Glide | null>(null);
  const optionsRef = useRef(getOptions);
  const onIndexRef = useRef(onIndex);

  useEffect(() => {
    onIndexRef.current = onIndex;
  });

  useEffect(() => {
    if (!ref.current) return;
    const glide = new Glide(ref.current, optionsRef.current());
    glide.on(["mount.after", "run.after"], () => onIndexRef.current?.(glide.index));
    glide.mount();
    glideRef.current = glide;
    return () => {
      glide.destroy();
      glideRef.current = null;
    };
  }, [ref]);

  return glideRef;
}
