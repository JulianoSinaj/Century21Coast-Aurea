import { AboutSection } from "@/components/AboutSection";
import { AgentsCarousel } from "@/components/AgentsCarousel";
import { CitySlider } from "@/components/CitySlider";
import { FestiveBadge } from "@/components/FestiveBadge";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/hero/Hero";
import { MapSearchSection } from "@/components/MapSearchSection";
import { FeaturedProperties } from "@/components/properties/FeaturedProperties";
import { ListedProperties } from "@/components/properties/ListedProperties";
import { SellSection } from "@/components/SellSection";
import { Testimonials } from "@/components/Testimonials";

/** Homepage — block order from design-system-century21.md §2 (1440 heights in comments). */
export default function Home() {
  return (
    <>
      <Header /> {/* fixed · 116 / 90 */}
      <main className="overflow-x-clip">
        <Hero /> {/* 900 (h-screen) */}
        <FeaturedProperties /> {/* 1157 */}
        <ListedProperties /> {/* 935 */}
        <MapSearchSection /> {/* 903 */}
        <CitySlider /> {/* 792 */}
        <SellSection /> {/* 828 */}
        <AgentsCarousel /> {/* 686 */}
        <AboutSection /> {/* banner 575 + about 785 (mt -170) */}
        <Testimonials /> {/* 444 */}
      </main>
      <Footer /> {/* strip 50 + 838 + bottom bar 70 */}
      <FestiveBadge />
    </>
  );
}
