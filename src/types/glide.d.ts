declare module "@glidejs/glide" {
  export type GlidePeek = number | { before: number; after: number };

  export interface GlideOptions {
    type?: "slider" | "carousel";
    startAt?: number;
    perView?: number;
    focusAt?: number | "center";
    gap?: number;
    autoplay?: number | false;
    hoverpause?: boolean;
    keyboard?: boolean;
    bound?: boolean;
    swipeThreshold?: number | false;
    dragThreshold?: number | false;
    perTouch?: number | false;
    touchRatio?: number;
    touchAngle?: number;
    animationDuration?: number;
    rewind?: boolean;
    rewindDuration?: number;
    animationTimingFunc?: string;
    peek?: GlidePeek;
    breakpoints?: Record<number, Partial<GlideOptions>>;
  }

  export default class Glide {
    constructor(selector: string | HTMLElement, options?: GlideOptions);
    index: number;
    settings: GlideOptions;
    mount(extensions?: Record<string, unknown>): this;
    update(settings?: Partial<GlideOptions>): this;
    destroy(): this;
    go(pattern: string): this;
    pause(): this;
    play(interval?: number): this;
    on(event: string | string[], handler: (...args: unknown[]) => void): this;
  }
}
