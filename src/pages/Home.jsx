import Hero from "../components/sections/Hero";
import Categories from "../components/sections/Categories";
import TrendingGrid from "../components/sections/TrendingGrid";
import CTABanner from "../components/sections/CTABanner";
import Icon from "../components/ui/Icon";

/**
 * Home Page — Composes Hero, Categories, TrendingGrid, CTABanner.
 * Matches Stitch "CampusKart - Desktop Home" screen.
 */
export default function Home() {
  return (
    <main>
      <Hero />
      <Categories />
      <TrendingGrid />
      <CTABanner />

      {/* Floating Action Button for Mobile */}
      <button className="md:hidden fixed bottom-8 right-8 w-16 h-16 bg-secondary-container text-on-secondary-container rounded-full shadow-xl flex items-center justify-center z-50 active:scale-90 transition-transform cursor-pointer">
        <Icon name="add" size={32} filled />
      </button>
    </main>
  );
}
