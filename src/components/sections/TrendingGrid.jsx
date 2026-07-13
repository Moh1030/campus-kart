import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import Icon from "../ui/Icon";
import ProductCard from "./ProductCard";
import useScrollAnimation from "../../hooks/useScrollAnimation";

/**
 * TrendingGrid — "Trending on Campus" section from Stitch Home.
 * Header with filter/sort + 4-column product card grid.
 */
export default function TrendingGrid() {
  const trending = useSelector((state) => state.listings.trending);
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-[32px] bg-[#FAFAF9]" ref={ref}>
      <div className="max-w-[1280px] mx-auto px-[48px]">
        {/* Header */}
        <div className="flex items-center justify-between mb-[32px]">
          <div>
            <h2 className="font-bold text-on-surface text-[32px] leading-[40px] tracking-[-0.01em]">
              Trending on Campus
            </h2>
            <p className="text-on-surface-variant text-[14px] leading-[20px] mt-[4px]">
              Hottest deals posted in the last 24 hours
            </p>
          </div>
          <div className="flex gap-[16px]">
            <button className="p-2 border-2 border-outline-variant rounded-xl hover:bg-surface-container transition-colors">
              <Icon name="tune" />
            </button>
            <select className="bg-surface border-2 border-outline-variant rounded-xl text-[14px] leading-[20px] px-[16px] py-2 focus:ring-primary cursor-pointer">
              <option>Sort by: Recent</option>
              <option>Sort by: Price Low-High</option>
              <option>Sort by: Nearest</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[24px]">
          {trending.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <ProductCard listing={item} variant="trending" />
            </motion.div>
          ))}
        </div>

        {/* Show More */}
        <div className="mt-[32px] flex justify-center">
          <button className="bg-surface border-2 border-primary text-primary px-[32px] py-3 rounded-2xl font-bold hover:bg-primary-container hover:text-on-primary-container transition-all cursor-pointer">
            Show More Deals
          </button>
        </div>
      </div>
    </section>
  );
}
