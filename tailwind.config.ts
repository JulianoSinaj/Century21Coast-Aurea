import type { Config } from "tailwindcss";

/**
 * Design tokens — design-system-century21.md §6.2 (measured values).
 * Additions vs. the spec file are marked `// +` and only expose the theme
 * CSS variables (§1.1 dark-mode table) as utilities so `body.dark` can swap them.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    screens: {
      xs: { max: "377px" },
      s: { max: "455px" },
      sm: "640px",
      sm2: "660px", // site's custom sm
      md: "769px",
      lg: "1024px",
      xl: "1280px",
      "1440": "1440px",
      "2xl": "1536px",
    },
    container: {
      center: false,
      padding: { DEFAULT: "1rem", sm2: "3.5rem", lg: "5rem", xl: "6.5rem", "2xl": "8rem" },
    },
    extend: {
      colors: {
        gold: {
          55: "#A19276", 64: "#BEAF87", 70: "#C9BD9C", 75: "#D2C8AC",
          90: "#EDE9DE", 97: "#FAF8F5", 99: "#FDFDFC",
        },
        grey: {
          10: "#1A191A", 15: "#252526", 25: "#414042", 30: "#4B4C4E",
          40: "#646668", 50: "#808285", 60: "#97999B",
        },
        white: { DEFAULT: "#FFFFFF", 91: "#E6E7E8", 95: "#F4F4F6", 97: "#F7F7F8", 99: "#FCFCFD" },
        surface: { map: "#262627", footer: "#141415", dark: "#121212" },
        dot: "#D9D9D9",
        muted: "#999999",
        whatsapp: "#4DC247",
        // + theme-variable colours (values flip under body.dark)
        v: {
          black: "var(--black-shade)",
          text: "var(--text-black)",
          "black-gold": "var(--black-shade-gold)",
          "white-97": "var(--white-shade-97)",
          "white-95": "var(--white-shade-95)",
          "gold-90": "var(--gold-shade-90)",
          "grey-15": "var(--grey-shade-15)",
          "grey-50": "var(--grey-shade-50)",
          "grey-60": "var(--grey-shade-60)",
          "gray-08": "var(--gray-shade-08)",
          "white-to-black": "var(--white-to-black)",
          "white-to-gray-10": "var(--white-to-gray-10)",
          "white-99-to-gray-08": "var(--white-shade-99-to-gray-08)",
          "gold-99": "var(--gold-shade-99)",
          "grey-08-to-white": "var(--grey-08-to-white)",
        },
      },
      fontFamily: {
        barlow: ["var(--font-barlow)", '"Barlow Semi Condensed"', "sans-serif"],
        oakes: ["var(--font-hanken)", '"Hanken Grotesk"', "sans-serif"],
        urbanist: ["var(--font-urbanist)", "Urbanist", "sans-serif"],
      },
      fontSize: {
        h0: ["96px", "96px"], h1: ["64px", "76px"], h2: ["56px", "66px"],
        h3: ["48px", "56px"], h4: ["40px", "46px"], h5: ["28px", "32px"],
        h6: ["20px", "24px"], p1: ["18px", "20px"], p2: ["16px", "18px"],
        p3: ["13px", "15px"], outline: ["200px", "230px"],
      },
      boxShadow: {
        "2xl": "0 25px 40px -18px rgba(0,0,0,0.25)",
        "3xl": "25px 25px 70px 6px rgba(0,0,0,0.25)",
        card: "0 20px 40px 0 rgba(0,0,0,0.06)",
        city: "48px 58px 44px 0 rgba(0,0,0,0.09)",
        dot: "0 0 1px 2px rgba(190,175,135,0.6)",
        "dot-active": "0 0 1px 3px rgba(223,217,200,0.6)",
      },
      backdropBlur: { md: "12px" },
      transitionTimingFunction: {
        glide: "cubic-bezier(0.165, 0.84, 0.44, 1)",
        out: "cubic-bezier(0, 0, 0.2, 1)",
        std: "cubic-bezier(0.4, 0, 0.2, 1)",
        pop: "cubic-bezier(0.2, 0.9, 0.3, 1.25)",
      },
      transitionDuration: { 150: "150ms", 200: "200ms", 300: "300ms", 400: "400ms", 800: "800ms" },
      letterSpacing: { tighter: "-0.05em" },
    },
  },
  plugins: [],
};

export default config;
