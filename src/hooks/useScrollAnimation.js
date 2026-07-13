import { useState, useEffect, useRef } from "react";

/**
 * useScrollAnimation — IntersectionObserver-based hook for on-scroll animations.
 * @param {object} [options]
 * @param {number} [options.threshold=0.1] - Visibility threshold
 * @param {string} [options.rootMargin="0px 0px -60px 0px"] - Observer margin
 * @param {boolean} [options.triggerOnce=true] - Only trigger once
 * @returns {{ ref: React.RefObject, isVisible: boolean }}
 */
export default function useScrollAnimation({
  threshold = 0.1,
  rootMargin = "0px 0px -60px 0px",
  triggerOnce = true,
} = {}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (triggerOnce) {
            observer.unobserve(element);
          }
        } else if (!triggerOnce) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold, rootMargin, triggerOnce]);

  return { ref, isVisible };
}
