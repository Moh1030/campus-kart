import { motion } from "framer-motion";
import Button from "../ui/Button";
import useScrollAnimation from "../../hooks/useScrollAnimation";

/**
 * CTABanner — "Got stuff to sell?" section from Stitch Home.
 * Full-width indigo container with rounded-[40px].
 */
export default function CTABanner() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-24" ref={ref}>
      <div className="max-w-[1280px] mx-auto px-[48px]">
        <motion.div
          className="relative bg-primary-container rounded-[40px] p-[32px] lg:p-24 overflow-hidden soft-layer-shadow"
          initial={{ opacity: 0, y: 32 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="relative z-10 max-w-2xl space-y-[24px]">
            <h2 className="font-bold text-on-primary-container text-[40px] leading-[48px] tracking-[-0.02em]">
              Got stuff to sell?
            </h2>
            <p className="text-on-primary-container/80 text-[16px] leading-[24px]">
              Declutter your dorm and make some extra cash. List your items in
              less than 60 seconds and connect with verified students instantly.
            </p>
            <div className="flex gap-[16px] pt-[16px]">
              <Button variant="secondary" size="lg" className="hover-lift">
                Post Your First Ad
              </Button>
            </div>
          </div>

          {/* Background decoration */}
          <div className="absolute right-0 bottom-0 w-1/2 h-full opacity-30 pointer-events-none" />
        </motion.div>
      </div>
    </section>
  );
}
