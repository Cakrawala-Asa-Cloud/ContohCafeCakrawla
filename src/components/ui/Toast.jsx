import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

/** Toast status ringan (form reservasi), animasi masuk/keluar. */
export function Toast({ message, onDone }) {
  useEffect(() => {
    if (!message) return undefined;
    const timer = window.setTimeout(() => onDone?.(), 4200);
    return () => window.clearTimeout(timer);
  }, [message, onDone]);

  return (
    <AnimatePresence>
      {message ? (
        <motion.div
          className="toast is-on"
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 16, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          exit={{ opacity: 0, y: 12, x: "-50%" }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          {message}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
