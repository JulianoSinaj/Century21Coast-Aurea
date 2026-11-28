import { featuredProperties } from "@/data/mockData";
import { SectionHeading } from "../ui";
import { PropertyCardOverlay } from "./PropertyCardOverlay";

/** §2.4 — 3 × 389px grid, gap 32 at 1440; 1 column below 769px. */
export function FeaturedProperties() {
  return (
    <div className="container bg-v-white-97">
      <SectionHeading
        outline="Pronat"
        title="Prona të Përzgjedhura"
        subtitle="Zgjedhja jonë e pronave më të veçanta në treg"
        weight={800}
        titleClassName="max-w-[calc(40px_+_6.5em)]"
      />
      <div className="grid grid-cols-1 gap-8 pb-12 sm:pb-20 md:grid-cols-3">
        {featuredProperties.map((p) => (
          <PropertyCardOverlay key={p.id} p={p} />
        ))}
      </div>
    </div>
  );
}
