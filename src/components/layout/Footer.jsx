import { navLinks } from "@/data/content";
import { site } from "@/config/site";
import { BrandMark } from "@/components/ui/Brand";

/** Footer gelap + wordmark besar. */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <BrandMark light />
            <p>
              Kopi jujur, ruang hangat,<br />dan cerita yang tidak buru-buru.
            </p>
          </div>

          <nav className="footer-nav" aria-label="Navigasi footer">
            <div>
              <p className="footer-label">Jelajahi</p>
              {navLinks.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
            </div>
            <div>
              <p className="footer-label">Sosial</p>
              <a href={site.contact.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
              <a href={site.contact.maps} target="_blank" rel="noopener noreferrer">Google Maps</a>
              <a href={`https://wa.me/${site.contact.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            </div>
            <div>
              <p className="footer-label">Kontak</p>
              <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
              <a href={`tel:${site.contact.whatsapp}`}>{site.contact.phone}</a>
              <a href="#kunjungi">Reservasi meja</a>
            </div>
          </nav>
        </div>

        <div className="footer-wordmark" aria-hidden="true">KOPI CAKRAWALA</div>

        <div className="footer-bottom">
          <p>© {year} {site.name}. Semua hak dilindungi.</p>
          <p className="footer-demo">
            Demo showcase oleh{" "}
            <a href={site.demo.url} target="_blank" rel="noopener noreferrer">
              Cakrawala Asa <span aria-hidden="true">↗</span>
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
