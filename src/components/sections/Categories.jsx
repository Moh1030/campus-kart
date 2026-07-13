import { motion } from "framer-motion";
import Icon from "../ui/Icon";
import useScrollAnimation from "../../hooks/useScrollAnimation";

const CATEGORIES = [
  { name: "Textbooks", icon: "menu_book", bgClass: "bg-primary-fixed-dim", iconColor: "text-primary" },
  { name: "Electronics", icon: "laptop_mac", bgClass: "bg-secondary-fixed-dim", iconColor: "text-secondary" },
  { name: "Cycles", icon: "pedal_bike", bgClass: "bg-tertiary-fixed", iconColor: "text-tertiary" },
  { name: "Fashion", icon: "checkroom", bgClass: "bg-surface-container-highest", iconColor: "text-on-surface-variant" },
  { name: "Dorm Decor", icon: "chair", bgClass: "bg-surface-container-highest", iconColor: "text-on-surface-variant" },
  { name: "Others", icon: "more_horiz", bgClass: "bg-surface-container-highest", iconColor: "text-on-surface-variant" },
];

/**
 * Categories — 6-column grid of circular icon cards from Stitch Home.
 */
export default function Categories() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-[32px] bg-[#FAFAF9]">
      <div className="max-w-[1280px] mx-auto px-[48px]" ref={ref}>
        {/* Header */}
        <div className="flex items-center justify-between mb-[24px]">
          <h2 className="font-bold text-on-surface text-[32px] leading-[40px] tracking-[-0.01em]">
            Shop Categories
          </h2>
          <a
            href="#"
            className="text-primary font-bold flex items-center gap-[4px] hover:underline"
          >
            View All <Icon name="chevron_right" />
          </a>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-[16px]">
          {CATEGORIES.map((cat, i) => (
            <motion.a
              key={cat.name}
              href="#"
              className="group flex flex-col items-center gap-[16px] p-[24px] bg-surface rounded-3xl soft-layer-shadow hover-lift"
              initial={{ opacity: 0, y: 24 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <div
                className={`w-16 h-16 rounded-full ${cat.bgClass} flex items-center justify-center ${cat.iconColor}`}
              >
                <Icon name={cat.icon} size={32} />
              </div>
              <span className="text-[12px] leading-[16px] font-semibold text-on-surface group-hover:text-primary transition-colors">
                {cat.name}
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
