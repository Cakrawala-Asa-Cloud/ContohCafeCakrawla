import { motion } from "framer-motion";
import { EASE_OUT, revealVariants, viewportOnce } from "@/lib/constants";

/**
 * Wrapper animasi masuk saat masuk viewport.
 * Menghormati prefers-reduced-motion via MotionConfig di App.
 */
export function Reveal({
  children,
  delay = 0,
  y = 32,
  blur = true,
  className,
  as = "div",
  amount = viewportOnce.amount,
  style,
  ...rest
}) {
  const Component = motion[as] ?? motion.div;

  return (
    <Component
      className={className}
      style={style}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      variants={{
        hidden: { ...revealVariants.hidden, y, filter: blur ? "blur(6px)" : "none" },
        visible: {
          ...revealVariants.visible,
          transition: { duration: 0.95, delay, ease: EASE_OUT },
        },
      }}
      {...rest}
    >
      {children}
    </Component>
  );
}

/** Stagger container untuk anak-anaknya. */
export function RevealGroup({ children, className, stagger = 0.08, amount = viewportOnce.amount, ...rest }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger } },
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
