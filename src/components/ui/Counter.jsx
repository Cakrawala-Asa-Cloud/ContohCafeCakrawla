import { useEffect, useRef } from "react";
import { animate, useInView } from "framer-motion";

/** Angka statistik yang berhitung saat masuk layar. */
export function Counter({ value, suffix = "", decimal = false, duration = 1.7 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });

  useEffect(() => {
    const node = ref.current;
    if (!node || !inView) return undefined;

    const controls = animate(0, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        const formatted = decimal
          ? latest.toFixed(1).replace(".", ",")
          : Math.round(latest).toLocaleString("id-ID");
        node.textContent = `${formatted}${suffix}`;
      },
    });

    return () => controls.stop();
  }, [inView, value, suffix, decimal, duration]);

  return (
    <strong ref={ref}>
      {decimal ? value.toFixed(1).replace(".", ",") : value}
      {suffix}
    </strong>
  );
}
