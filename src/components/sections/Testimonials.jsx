import { testimonials } from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Stars } from "@/components/ui/Stars";

/** Testimoni + skor Google. */
export function Testimonials() {
  return (
    <section className="section testimonials" id="ulasan">
      <div className="container">
        <div className="testimonial-grid">
          <div className="testimonial-intro">
            <Reveal>
              <Eyebrow>05 — Kata mereka</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="section-title">
                Yang datang untuk kopi,<br />
                <em>tinggal untuk suasananya.</em>
              </h2>
            </Reveal>

            <Reveal className="google-rating bezel" delay={0.16}>
              <div className="bezel-inner google-rating-inner">
                <div className="google-score">4,9</div>
                <div>
                  <Stars dark />
                  <p>1.200+ ulasan di Google Maps</p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="testimonial-cards">
            {testimonials.map((item, index) => (
              <Reveal as="figure" className="quote-card bezel" key={item.name} delay={index * 0.1}>
                <div className="bezel-inner">
                  <span className="quote-mark" aria-hidden="true">“</span>
                  <blockquote>{item.quote}</blockquote>
                  <figcaption>
                    <strong>{item.name}</strong>
                    <span>{item.meta}</span>
                  </figcaption>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
