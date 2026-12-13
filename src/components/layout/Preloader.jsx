import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BrandMark } from "@/components/ui/Brand";
import { site } from "@/config/site";

/**
 * Intro singkat: tirai espresso dengan logo, lalu terbuka.
 * Hanya tampil sekali per sesi dan dilewati saat reduce motion.
 */
export function Preloader() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = sessionStorage.getItem("cakrawala-intro") === "1";
    return !reduce && !seen;
  });

  useEffect(() => {
    if (!visible) return undefined;
    const timer = window.setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem("cakrawala-intro", "1");
    }, 1500);

    return () => window.clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="preloader"
          initial={{ opacity: 1 }}
          exit={{ y: "-100%", transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } }}
          aria-hidden="true"
        >
          <motion.div
            className="preloader-inner"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }}
          >
            <BrandMark light className="preloader-mark" />
            <p className="preloader-name">{site.name}</p>
            <p className="preloader-sub">Slow mornings since {site.since}</p>
            <span className="preloader-line" />
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
