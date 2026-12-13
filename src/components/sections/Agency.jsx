import { whatsappLink } from "@/lib/whatsapp";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

const agencyMessage =
  "Halo Cakrawala Asa, saya tertarik membuat website coffee shop seperti demo Kopi Cakrawala.";

/** CTA penutup untuk agensi (demo credit). */
export function Agency() {
  return (
    <section className="agency">
      <div className="container agency-inner">
        <div className="agency-copy">
          <Reveal as="p" className="agency-kicker">
            Website demo oleh Cakrawala Asa
          </Reveal>
          <Reveal as="h2" delay={0.06}>
            Punya coffee shop?<br />
            <em>Website seperti ini bisa jadi milikmu.</em>
          </Reveal>
        </div>
        <Reveal className="agency-actions" delay={0.12}>
          <p>
            Desain custom, cepat, dan siap menarik pelanggan baru. Konsultasi gratis dulu, tanpa
            tekanan.
          </p>
          <Button variant="cream" href={whatsappLink(agencyMessage)}>
            Konsultasi Gratis
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
