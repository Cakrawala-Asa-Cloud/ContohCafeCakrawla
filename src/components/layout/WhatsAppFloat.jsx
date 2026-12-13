import { useEffect, useState } from "react";
import { defaultReservationMessage, whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/Icons";

/** CTA WhatsApp mengambang: muncul setelah scroll, sembunyi di footer. */
export function WhatsAppFloat({ menuOpen }) {
  const [pastThreshold, setPastThreshold] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastThreshold(window.scrollY > 460);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const footer = document.querySelector(".footer");
    if (!footer || !("IntersectionObserver" in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => setFooterVisible(entries[0]?.isIntersecting ?? false),
      { threshold: 0.04 }
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const visible = pastThreshold && !footerVisible && !menuOpen;

  return (
    <a
      className={`wa-float${visible ? " is-visible" : ""}`}
      href={whatsappLink(defaultReservationMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Reservasi via WhatsApp"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
    >
      <span className="wa-float-text">Reservasi via WhatsApp</span>
      <span className="wa-float-icon" aria-hidden="true">
        <WhatsAppIcon />
      </span>
    </a>
  );
}
