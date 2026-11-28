import type { Metadata } from "next";
import { Barlow_Semi_Condensed, Hanken_Grotesk, Urbanist } from "next/font/google";
import { ThemeProvider, themeInitScript } from "@/components/ThemeProvider";
import "./globals.css";

/* §1.2 — the three families loaded by the live site */
const barlow = Barlow_Semi_Condensed({
  variable: "--font-barlow",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Century 21 Albania — Zbuloni pronën tuaj të ëndrrave",
  description:
    "Prona në shitje dhe me qira në Tiranë, Durrës, Vlorë, Sarandë, Shkodër dhe Pogradec. Apartamente, vila, zyra, dyqane dhe toka.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="sq" className={`${barlow.variable} ${hanken.variable} ${urbanist.variable}`}>
      <body suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
