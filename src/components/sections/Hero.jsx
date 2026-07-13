import { motion } from "framer-motion";
import Button from "../ui/Button";
import Badge from "../ui/Badge";
import Icon from "../ui/Icon";
import useScrollAnimation from "../../hooks/useScrollAnimation";

/**
 * Hero — Desktop Home hero section matching Stitch exactly.
 * 2-column: left (trust badge, h1, subtitle, CTAs) + right (rotated image card).
 */
export default function Hero() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.05 });

  return (
    <section ref={ref} className="relative w-full overflow-hidden bg-surface py-24">
      <div className="max-w-[1280px] mx-auto px-[48px] grid grid-cols-1 lg:grid-cols-2 gap-[32px] items-center relative z-10">
        {/* Left Column */}
        <motion.div
          className="space-y-[24px]"
          initial={{ opacity: 0, y: 32 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {/* Trust Badge */}
          <div className="inline-flex items-center gap-[8px] bg-primary-fixed text-on-primary-fixed px-[16px] py-1 rounded-full">
            <Icon name="verified_user" size={18} />
            <span className="text-[12px] leading-[16px] font-semibold uppercase tracking-wider">
              Trusted by 50k+ Students
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-bold text-on-surface text-[40px] leading-[48px] tracking-[-0.02em] lg:text-[56px] lg:leading-[64px]">
            Your Campus,
            <br />
            <span className="text-primary">Your Marketplace.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-[16px] leading-[24px] text-on-surface-variant max-w-lg">
            The safest way to buy and sell textbooks, electronics, and dorm
            essentials with peers on your campus. Fast, secure, and
            student-first.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-[16px] pt-[16px]">
            <Button variant="primary" size="lg" className="hover-lift">
              Start Browsing
            </Button>
            <Button variant="outline" size="lg">
              How it Works
            </Button>
          </div>
        </motion.div>

        {/* Right Column: Rotated Image */}
        <motion.div
          className="relative hidden lg:block"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isVisible ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
        >
          {/* Gradient placeholder behind */}
          <div className="aspect-square bg-gradient-to-br from-primary-fixed to-secondary-fixed rounded-3xl overflow-hidden soft-layer-shadow rotate-3 scale-95 relative z-0" />

          {/* Main image */}
          <div className="absolute inset-0 -rotate-3 hover:rotate-0 transition-transform duration-500 rounded-3xl overflow-hidden soft-layer-shadow z-10">
            <img
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA83vSb9ruulhVuJWzyglMKF8-uTn6J9ZAEC1ajiVNWlrGu2K-z9MYW8gDrwpcnKRsWxBOb8XTrSMEE5oR-zSynCT7HeijOftGorO7bUBLoJHw0t-Bh_o1eOpjdZ6kY6EZhp0YHkVG-FtgeZMhxAewefPQ_XlZdx-HnZK4Ru3mzxZax7PZ_toSrDc8v-FMIm_3Lqw_YShqHzexEYmzqZTE7zK4GkPJQGs_rRD7CLVdlWeuKeoPQ5g-WJ-9DzJv0uMMECbr-Huurq94"
              alt="Vibrant university campus courtyard with students"
            />
          </div>
        </motion.div>
      </div>

      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none" />
    </section>
  );
}
