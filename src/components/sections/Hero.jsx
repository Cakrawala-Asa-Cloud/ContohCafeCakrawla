import { motion } from "framer-motion";
import { site } from "@/config/site";
import { EASE_OUT } from "@/lib/constants";
import { useOpenStatus } from "@/hooks/useOpenStatus";
import { CoffeeScene } from "@/components/three/CoffeeScene";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { Stars } from "@/components/ui/Stars";
import { BrandMark } from "@/components/ui/Brand";

const titleLines = [
  { text: "Kopi jujur" },
  { text: "untuk ", em: "pagi" },
  { text: "", em: "yang pelan." },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay, ease: EASE_OUT },
  }),
};

/** Hero gelap dengan scene Three.js, judul mask-reveal, dan cascade foto. */
export function Hero() {
  const openStatus = useOpenStatus();

  return (
    <section className="hero" id="top">
      <CoffeeScene />
      <div className="hero-veil" aria-hidden="true" />
      <div className="hero-noise" aria-hidden="true" />

      <div className="container hero-grid">
        <div className="hero-copy">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0.05}>
            <Eyebrow dot>Specialty coffee · Sejak {site.since}</Eyebrow>
          </motion.div>

          <h1 className="hero-title" aria-label="Kopi jujur untuk pagi yang pelan.">
            {titleLines.map((line, index) => (
              <span className="line" key={line.text || line.em || index}>
                <motion.span
                  initial={{ y: "112%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.15, delay: 0.12 + index * 0.1, ease: EASE_OUT }}
                >
                  {line.text}
                  {line.em ? <em>{line.em}</em> : null}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="hero-lede"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={0.5}
          >
            Kami menyangrai biji lokal Nusantara setiap minggu, menyeduhnya dengan tangan, dan
            menyiapkan ruang hangat untuk cerita-cerita yang panjang.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={0.62}
          >
            <Button href="#menu" variant="cream">Jelajahi Menu</Button>
            <a className="text-link text-link--light" href="#cerita">
              Kenali kami <span className="text-link-line" aria-hidden="true" />
            </a>
          </motion.div>

          <motion.div
            className="hero-meta"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={0.74}
          >
            <div className="meta-item">
              <span className="meta-label">Jam buka</span>
              <span className="meta-value">{openStatus}</span>
            </div>
            <span className="meta-divider" aria-hidden="true" />
            <div className="meta-item">
              <span className="meta-label">Lokasi</span>
              <span className="meta-value">Cihideung, Tasikmalaya</span>
            </div>
          </motion.div>
        </div>

        <div className="hero-visual">
          <motion.figure
            className="hero-main bezel bezel--dark"
            initial={{ opacity: 0, y: 34, rotate: 4 }}
            animate={{ opacity: 1, y: 0, rotate: 1.4 }}
            transition={{ duration: 1.3, delay: 0.3, ease: EASE_OUT }}
          >
            <div className="bezel-inner">
              <img
                src="https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=1000&q=85"
                alt="Barista menuangkan latte art ke cangkir di atas meja kayu"
                width="1000"
                height="1250"
                fetchPriority="high"
              />
              <figcaption className="hero-tag">
                <span>Signature</span>Latte Cakrawala
              </figcaption>
            </div>
          </motion.figure>

          <motion.figure
            className="hero-sub bezel bezel--dark"
            initial={{ opacity: 0, y: 28, rotate: -6 }}
            animate={{ opacity: 1, y: 0, rotate: -2.2 }}
            transition={{ duration: 1.3, delay: 0.48, ease: EASE_OUT }}
          >
            <div className="bezel-inner">
              <img
                src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=700&q=80"
                alt="Sudut meja kayu dengan tanaman di dalam coffee shop"
                width="700"
                height="525"
                loading="lazy"
              />
            </div>
          </motion.figure>

          <motion.div
            className="orbit"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.7, ease: EASE_OUT }}
            aria-hidden="true"
          >
            <svg viewBox="0 0 160 160" className="orbit-text">
              <defs>
                <path id="orbitPath" d="M80,80 m-58,0 a58,58 0 1,1 116,0 a58,58 0 1,1 -116,0" />
              </defs>
              <text>
                <textPath href="#orbitPath" startOffset="0%">
                  FRESHLY ROASTED · SINCE {site.since} · KOPI CAKRAWALA ·
                </textPath>
              </text>
            </svg>
            <span className="orbit-center">
              <BrandMark className="orbit-mark" />
            </span>
          </motion.div>

          <motion.div
            className="hero-rating"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.82, ease: EASE_OUT }}
          >
            <Stars />
            <p><strong>4,9</strong> dari 1.200+ ulasan Google</p>
          </motion.div>
        </div>
      </div>

      <div className="container hero-bottom">
        <span className="scroll-cue">
          <span className="scroll-dot" aria-hidden="true" />
          Gulir untuk menjelajah
        </span>
        <span className="hero-note">Biji lokal · Seduhan manual · Pastry harian</span>
      </div>
    </section>
  );
}
