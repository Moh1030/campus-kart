import { useSelector, useDispatch } from "react-redux";
import {
  toggleCategory,
  toggleCondition,
  setDistance,
  clearAllFilters,
} from "../../features/filtersSlice";
import Icon from "../ui/Icon";
import Button from "../ui/Button";

const CATEGORIES = ["Textbooks", "Lab Equipment", "Notes & Study Guides"];
const CONDITIONS = ["New", "Like New", "Good", "Fair"];

/**
 * SearchFilters — Left sidebar filter panel from Stitch Search Results.
 * Sticky, with Category, Price Range, Condition, Distance, and promo card.
 */
export default function SearchFilters() {
  const dispatch = useDispatch();
  const { categories, conditions, distance } = useSelector(
    (state) => state.filters
  );

  return (
    <aside className="w-full lg:w-72 shrink-0">
      <div className="sticky top-24 space-y-[24px]">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-[20px] leading-[28px] text-on-surface">
            Filters
          </h2>
          <button
            className="text-[12px] leading-[16px] font-semibold text-primary hover:underline cursor-pointer"
            onClick={() => dispatch(clearAllFilters())}
          >
            Clear All
          </button>
        </div>

        {/* Category */}
        <div className="space-y-[8px]">
          <h3 className="text-[10px] font-semibold text-on-surface uppercase tracking-wider">
            Category
          </h3>
          <div className="space-y-[4px]">
            {CATEGORIES.map((cat) => (
              <label
                key={cat}
                className="flex items-center gap-[8px] group cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={categories.includes(cat)}
                  onChange={() => dispatch(toggleCategory(cat))}
                  className="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary"
                />
                <span className="text-[14px] leading-[20px] group-hover:text-primary transition-colors">
                  {cat}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div className="space-y-[8px]">
          <h3 className="text-[10px] font-semibold text-on-surface uppercase tracking-wider">
            Price Range
          </h3>
          <div className="flex items-center gap-[8px]">
            <input
              type="number"
              placeholder="Min"
              className="w-full p-[8px] bg-white border border-outline-variant rounded-lg text-[14px] leading-[20px] focus:ring-primary outline-none"
            />
            <span className="text-outline">to</span>
            <input
              type="number"
              placeholder="Max"
              className="w-full p-[8px] bg-white border border-outline-variant rounded-lg text-[14px] leading-[20px] focus:ring-primary outline-none"
            />
          </div>
        </div>

        {/* Condition */}
        <div className="space-y-[8px]">
          <h3 className="text-[10px] font-semibold text-on-surface uppercase tracking-wider">
            Condition
          </h3>
          <div className="flex flex-wrap gap-[8px]">
            {CONDITIONS.map((cond) => (
              <button
                key={cond}
                className={`px-[16px] py-[4px] rounded-full text-[12px] leading-[16px] font-semibold border border-transparent transition-all cursor-pointer ${
                  conditions.includes(cond)
                    ? "bg-primary-fixed text-on-primary-fixed hover:border-primary"
                    : "bg-surface-container text-on-surface-variant hover:border-primary"
                }`}
                onClick={() => dispatch(toggleCondition(cond))}
              >
                {cond}
              </button>
            ))}
          </div>
        </div>

        {/* Distance */}
        <div className="space-y-[8px]">
          <h3 className="text-[10px] font-semibold text-on-surface uppercase tracking-wider">
            Distance
          </h3>
          <input
            type="range"
            min={0}
            max={10}
            value={distance}
            onChange={(e) => dispatch(setDistance(Number(e.target.value)))}
            className="w-full h-2 bg-surface-container-highest rounded-lg appearance-none cursor-pointer accent-primary"
          />
          <div className="flex justify-between text-[12px] leading-[16px] font-semibold text-outline">
            <span>Campus Only</span>
            <span>10 miles</span>
          </div>
        </div>

        {/* Promotional Card */}
        <div className="bg-primary-container p-[24px] rounded-xl text-on-primary-container relative overflow-hidden">
          <div className="relative z-10">
            <p className="text-[12px] leading-[16px] font-semibold text-on-primary-container/80 mb-[4px]">
              Premium Listing
            </p>
            <h4 className="font-semibold text-[20px] leading-[28px] mb-[8px]">
              Sell Faster
            </h4>
            <p className="text-[14px] leading-[20px] mb-[16px] opacity-90">
              Get 10x more views by boosting your ad to the top of results.
            </p>
            <button className="w-full py-[8px] bg-white text-primary font-bold rounded-lg shadow-md active:scale-95 transition-all cursor-pointer">
              Go Premium
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
