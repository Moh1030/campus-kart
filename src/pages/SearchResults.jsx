import { useSelector, useDispatch } from "react-redux";
import { motion } from "framer-motion";
import { setSortBy } from "../features/filtersSlice";
import SearchFilters from "../components/sections/SearchFilters";
import ProductCard from "../components/sections/ProductCard";
import SkeletonLoader from "../components/ui/SkeletonLoader";
import Icon from "../components/ui/Icon";
import useScrollAnimation from "../hooks/useScrollAnimation";

/**
 * SearchResults Page — Matches Stitch "Search Results - Desktop" screen.
 * Breadcrumbs, filters sidebar, result grid, skeletons, pagination.
 */
export default function SearchResults() {
  const dispatch = useDispatch();
  const { searchQuery, locationLabel, resultCount, sortBy } = useSelector(
    (state) => state.filters
  );
  const { searchResults } = useSelector((state) => state.listings);
  const { ref, isVisible } = useScrollAnimation();

  return (
    <main className="max-w-[1280px] mx-auto px-[48px] py-[24px]">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-[4px] mb-[24px] overflow-x-auto whitespace-nowrap custom-scrollbar pb-2">
        <a href="/" className="text-[14px] leading-[20px] text-on-surface-variant hover:text-primary">
          Home
        </a>
        <Icon name="chevron_right" size={16} className="text-outline" />
        <a href="#" className="text-[14px] leading-[20px] text-on-surface-variant hover:text-primary">
          Marketplace
        </a>
        <Icon name="chevron_right" size={16} className="text-outline" />
        <span className="text-[14px] leading-[20px] text-primary font-bold">
          Search: &quot;{searchQuery}&quot;
        </span>
      </nav>

      <div className="flex flex-col lg:flex-row gap-[32px]" ref={ref}>
        {/* Sidebar */}
        <SearchFilters />

        {/* Main Content */}
        <section className="flex-1">
          {/* Toolbar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-[16px] mb-[32px]">
            <div>
              <h1 className="font-bold text-[32px] leading-[40px] tracking-[-0.01em] text-on-surface">
                {resultCount} Results for &quot;{searchQuery}&quot;
              </h1>
              <p className="text-[14px] leading-[20px] text-on-surface-variant">
                Showing results in <strong>Textbooks</strong> from around{" "}
                <strong>{locationLabel}</strong>
              </p>
            </div>
            <div className="flex items-center gap-[8px]">
              <span className="text-[14px] leading-[20px] text-on-surface-variant">Sort by:</span>
              <select
                className="p-[8px] bg-white border border-outline-variant rounded-lg text-[14px] leading-[20px] font-semibold outline-none focus:ring-primary cursor-pointer"
                value={sortBy}
                onChange={(e) => dispatch(setSortBy(e.target.value))}
              >
                <option value="newest">Newest First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="distance">Distance: Nearest</option>
              </select>
            </div>
          </div>

          {/* Results Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-[24px]">
            {searchResults.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <ProductCard listing={item} variant="search" />
              </motion.div>
            ))}

            {/* Skeleton Loaders */}
            <SkeletonLoader variant="card" />
            <SkeletonLoader variant="card" />
          </div>

          {/* Pagination */}
          <div className="mt-[32px] flex items-center justify-center gap-[8px]">
            <button className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center hover:bg-surface-container transition-all cursor-pointer">
              <Icon name="chevron_left" />
            </button>
            <button className="w-10 h-10 rounded-full bg-primary text-on-primary font-bold shadow-md">
              1
            </button>
            {[2, 3].map((n) => (
              <button
                key={n}
                className="w-10 h-10 rounded-full hover:bg-surface-container transition-all font-medium cursor-pointer"
              >
                {n}
              </button>
            ))}
            <span className="text-outline">...</span>
            <button className="w-10 h-10 rounded-full hover:bg-surface-container transition-all font-medium cursor-pointer">
              8
            </button>
            <button className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center hover:bg-surface-container transition-all cursor-pointer">
              <Icon name="chevron_right" />
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
