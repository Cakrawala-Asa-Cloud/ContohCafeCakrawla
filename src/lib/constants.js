/** Kumpulan konstanta UI. */
export const EASE_OUT = [0.22, 1, 0.36, 1];
export const EASE_SOFT = [0.32, 0.72, 0, 1];

export const revealVariants = {
  hidden: { opacity: 0, y: 32, filter: "blur(6px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export const viewportOnce = { once: true, amount: 0.15 };
