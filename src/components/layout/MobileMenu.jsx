import { useEffect, useRef } from "react";
import { navLinks } from "@/data/content";
import { site } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { BrandMark } from "@/components/ui/Brand";

/**
 * Menu mobile full-screen. Fokus dipindah ke link pertama saat dibuka,
 * Escape menutup menu, dan `inert` mencegah fokus ke elemen tersembunyi.
 */
export function MobileMenu({ open, onClose }) {
  const firstLinkRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const timer = window.setTimeout(() => firstLinkRef.current?.focus({ preventScroll: true }), 420);
    return () => window.clearTimeout(timer);
  }, [open]);

  return (
    <div
      className={`mobile-menu${open ? " is-open" : ""}`}
      id="mobileMenu"
      aria-hidden={!open}
      {...(!open ? { inert: "" } : {})}
    >
      <div className="mobile-menu-inner">
        <nav className="mobile-nav" aria-label="Navigasi seluler">
          {navLinks.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              ref={index === 0 ? firstLinkRef : undefined}
              onClick={onClose}
            >
              <span>{link.index}</span>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="mobile-menu-foot">
          <div>
            <p className="mobile-foot-label">Temukan kami</p>
            <p>{site.address.street}, {site.address.city}</p>
            <p>Buka setiap hari · 07.00–22.00</p>
          </div>
          <Button
            href={`https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(
              "Halo Kopi Cakrawala, saya ingin reservasi meja."
            )}`}
          >
            WhatsApp
          </Button>
        </div>
        <BrandMark className="mobile-menu-mark" />
      </div>
    </div>
  );
}
