import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { gallery } from "@/data/content";
import { EASE_OUT } from "@/lib/constants";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";

/** Galeri masonry dengan lightbox keyboard-friendly. */
export function Gallery() {
  const [active, setActive] = useState(null);
  const closeRef = useRef(null);
  const open = active !== null;

  const close = useCallback(() => setActive(null), []);
  const step = useCallback((direction) => {
    setActive((current) => {
      if (current === null) return current;
      return (current + direction + gallery.length) % gallery.length;
    });
  }, []);

  // Fokus pindah ke tombol tutup saat lightbox terbuka, lalu kembali semula.
  useEffect(() => {
    if (!open) return undefined;
    const previous = document.activeElement;
    closeRef.current?.focus({ preventScroll: true });
    return () => previous?.focus?.({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    if (active === null) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [active, close, step]);

  const current = active !== null ? gallery[active] : null;

  return (
    <section className="section gallery-section" id="ruang">
      <div className="container">
        <SectionHead
          className="gallery-head"
          eyebrow="04 — Ruang"
          aside="Meja panjang dekat jendela, bar tempat cerita dimulai, dan sudut tenang di lantai dua. Pilih yang paling kamu suka."
          title={
            <>
              Sudut favorit<br />
              <em>untuk duduk lebih lama.</em>
            </>
          }
        />

        <Reveal className="gallery">
          {gallery.map((item, index) => (
            <motion.figure
              className={`gallery-item${item.size ? ` gallery-item--${item.size}` : ""}`}
              key={item.caption}
              tabIndex={0}
              role="button"
              aria-label={`Perbesar foto: ${item.caption}`}
              onClick={() => setActive(index)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setActive(index);
                }
              }}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, delay: (index % 3) * 0.06, ease: EASE_OUT }}
            >
              <img src={item.src} alt={item.alt} loading="lazy" />
              <figcaption>{item.caption}</figcaption>
              <span className="gallery-zoom" aria-hidden="true">＋</span>
            </motion.figure>
          ))}
        </Reveal>
      </div>

      <AnimatePresence>
        {current ? (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`Foto: ${current.caption}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={close}
          >
            <button
              className="lightbox-close"
              type="button"
              onClick={close}
              aria-label="Tutup foto"
              ref={closeRef}
            >
              ×
            </button>
            <button
              className="lightbox-arrow lightbox-arrow--prev"
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                step(-1);
              }}
              aria-label="Foto sebelumnya"
            >
              ‹
            </button>

            <motion.figure
              className="lightbox-figure"
              key={current.src}
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, ease: EASE_OUT }}
              onClick={(event) => event.stopPropagation()}
            >
              <img src={current.src} alt={current.alt} />
              <figcaption>{current.caption}</figcaption>
            </motion.figure>

            <button
              className="lightbox-arrow lightbox-arrow--next"
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                step(1);
              }}
              aria-label="Foto berikutnya"
            >
              ›
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
