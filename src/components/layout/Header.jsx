import { useEffect } from "react";
import { navLinks } from "@/data/content";
import { useScrolled } from "@/hooks/useScrolled";
import { useBodyLock } from "@/hooks/useBodyLock";
import { BrandLockup } from "@/components/ui/Brand";
import { Button } from "@/components/ui/Button";
import { MobileMenu } from "./MobileMenu";

/** Header mengambang dengan state transparan di hero gelap. */
export function Header({ menuOpen, setMenuOpen }) {
  const scrolled = useScrolled(24);
  useBodyLock(menuOpen);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape" && menuOpen) setMenuOpen(false);
    };
    const mql = window.matchMedia("(min-width: 981px)");
    const onChange = (event) => {
      if (event.matches) setMenuOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    mql.addEventListener("change", onChange);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      mql.removeEventListener("change", onChange);
    };
  }, [menuOpen, setMenuOpen]);

  const headerClass = [
    "site-header",
    scrolled ? "is-scrolled" : "",
    !scrolled && !menuOpen ? "site-header--transparent" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <header className={headerClass} id="siteHeader">
        <div className="nav-shell">
          <a className="brand" href="#top" aria-label="Kopi Cakrawala — kembali ke atas">
            <BrandLockup light={!scrolled && !menuOpen} />
          </a>

          <nav className="nav-links" aria-label="Navigasi utama">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <Button className="nav-cta" href="#kunjungi">
              Reservasi Meja
            </Button>
            <button
              className={`menu-toggle${menuOpen ? " is-open" : ""}`}
              id="menuToggle"
              type="button"
              aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              aria-expanded={menuOpen}
              aria-controls="mobileMenu"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
