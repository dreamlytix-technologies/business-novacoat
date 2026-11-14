import { useEffect, useRef, useState } from "react";

const EASE = "cubic-bezier(0.22, 0.61, 0.36, 1)";

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Fades + slides its children up when they scroll into view.
 *
 * Dependency-free replacement for the previous framer-motion version (same
 * look: 24px rise, same easing/duration/delay, triggers at 25% visible).
 * Uses IntersectionObserver + a CSS transition, and shows content immediately
 * for visitors who prefer reduced motion or browsers without the observer.
 */
export default function Reveal({ as = "div", delay = 0, duration = 0.9, once = true, className = "", style, children, ...rest }) {
  const Tag = as;
  const ref = useRef(null);
  const [visible, setVisible] = useState(
    () => prefersReducedMotion() || typeof IntersectionObserver === "undefined",
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || (visible && once)) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) io.disconnect();
        } else if (!once) {
          setVisible(false);
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once, visible]);

  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        ...style,
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateY(24px)",
        transition: `opacity ${duration}s ${EASE} ${delay}s, transform ${duration}s ${EASE} ${delay}s`,
        willChange: visible ? undefined : "opacity, transform",
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
