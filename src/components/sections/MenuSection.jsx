import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { menu, menuTabs } from "@/data/content";
import { EASE_OUT } from "@/lib/constants";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";

/** Menu interaktif: tab kategori, preview foto, dan aksesibel via keyboard. */
export function MenuSection() {
  const [active, setActive] = useState("signature");
  const [preview, setPreview] = useState(null);
  const tabRefs = useRef([]);

  const activeData = menu[active];
  const visual = preview ?? {
    img: activeData.img,
    alt: activeData.alt,
    name: "",
  };

  const items = useMemo(() => activeData.items, [activeData]);

  const activate = (key, focus = false) => {
    if (!menu[key] || key === active) return;
    setActive(key);
    setPreview(null);
    if (focus) {
      const index = menuTabs.findIndex((tab) => tab.key === key);
      tabRefs.current[index]?.focus({ preventScroll: true });
    }
  };

  const onTabKeyDown = (event, index) => {
    const keys = ["ArrowRight", "ArrowLeft", "Home", "End"];
    if (!keys.includes(event.key)) return;
    event.preventDefault();

    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % menuTabs.length;
    if (event.key === "ArrowLeft") next = (index - 1 + menuTabs.length) % menuTabs.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = menuTabs.length - 1;

    activate(menuTabs[next].key, true);
  };

  return (
    <section className="section menu-section" id="menu">
      <div className="container">
        <SectionHead
          className="menu-head"
          light
          eyebrow="02 — Menu"
          aside="Dari espresso klasik sampai manual brew biji tunggal. Semuanya bisa dinikmati di sini, atau dibawa pulang untuk menemani harimu."
          title={
            <>
              Diseduh pelan,<br />
              <em>diminum tanpa buru-buru.</em>
            </>
          }
        />

        <div className="menu-tabs" role="tablist" aria-label="Kategori menu">
          {menuTabs.map((tab, index) => {
            const isActive = active === tab.key;
            return (
              <button
                key={tab.key}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                className={`menu-tab${isActive ? " is-active" : ""}`}
                id={`tab-${tab.key}`}
                role="tab"
                type="button"
                aria-selected={isActive}
                aria-controls={`panel-${tab.key}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => activate(tab.key)}
                onKeyDown={(event) => onTabKeyDown(event, index)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="menu-layout">
          <div className="menu-panels">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                className="menu-panel is-active"
                id={`panel-${active}`}
                role="tabpanel"
                aria-labelledby={`tab-${active}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: EASE_OUT }}
                onMouseLeave={() => setPreview(null)}
              >
                <div className="menu-list">
                  {items.map((item, index) => {
                    const isPreviewing = preview?.name === item.name;
                    return (
                      <motion.article
                        className={`menu-row${isPreviewing ? " is-previewing" : ""}`}
                        key={item.name}
                        tabIndex={0}
                        aria-label={`Lihat foto ${item.name}`}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.05 + index * 0.045, ease: EASE_OUT }}
                        onPointerEnter={() => setPreview(item)}
                        onFocus={() => setPreview(item)}
                        onClick={() => setPreview(item)}
                      >
                        <div className="menu-row-head">
                          <h3>
                            {item.name}
                            {item.tag ? <span className="tag">{item.tag}</span> : null}
                          </h3>
                          <span className="dots" aria-hidden="true" />
                          <span className="price">{item.price}</span>
                        </div>
                        <p>{item.desc}</p>
                      </motion.article>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <Reveal className="menu-visual" delay={0.1}>
            <div className="bezel bezel--dark">
              <div className="bezel-inner">
                <div className="menu-image-wrap">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={visual.img}
                      src={visual.img}
                      alt={visual.alt}
                      width="800"
                      height="1000"
                      loading="lazy"
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.02 }}
                      transition={{ duration: 0.5, ease: EASE_OUT }}
                    />
                  </AnimatePresence>
                  <span className="menu-image-tag">{activeData.tag}</span>
                  <span className={`menu-image-name${visual.name ? " is-visible" : ""}`}>
                    {visual.name}
                  </span>
                </div>
                <div className="menu-visual-foot">
                  <p>{activeData.caption}</p>
                  <a className="menu-visual-link" href="#kunjungi">
                    Reservasi meja
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d="M7 17 17 7M8 7h9v9"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
            <p className="menu-note">Harga sudah termasuk pajak · Susu nabati +Rp 6.000</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
