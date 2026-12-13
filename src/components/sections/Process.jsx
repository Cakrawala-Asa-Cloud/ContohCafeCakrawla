import { process } from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";

/** Empat langkah proses, dengan garis waktu dekoratif. */
export function Process() {
  return (
    <section className="section process" id="proses">
      <div className="container">
        <SectionHead
          className="process-head"
          eyebrow="03 — Proses"
          aside="Kami percaya rasa yang baik tidak bisa dibuat terburu-buru. Setiap tahap punya waktunya sendiri."
          title={
            <>
              Empat langkah kecil,<br />
              <em>satu cangkir yang jujur.</em>
            </>
          }
        />

        <div className="process-grid">
          {process.map((step, index) => (
            <Reveal as="article" className="process-step" key={step.num} delay={index * 0.08}>
              <span className="process-num">{step.num}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
              <span className="process-dot" aria-hidden="true" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
