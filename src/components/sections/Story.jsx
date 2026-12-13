import { stats } from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { Counter } from "@/components/ui/Counter";

/** Cerita brand + statistik berhitung. */
export function Story() {
  return (
    <section className="section story" id="cerita">
      <div className="container">
        <SectionHead
          eyebrow="01 — Cerita kami"
          title={
            <>
              Dimulai dari satu mesin sangrai,<br />
              <em>tumbuh jadi rumah kedua.</em>
            </>
          }
        />

        <div className="story-grid">
          <div className="story-visual">
            <Reveal className="story-img bezel">
              <div className="bezel-inner">
                <img
                  src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1000&q=80"
                  alt="Interior Kopi Cakrawala dengan meja panjang dan pencahayaan hangat"
                  width="1000"
                  height="720"
                  loading="lazy"
                />
              </div>
            </Reveal>

            <Reveal className="story-img-sm bezel" delay={0.16}>
              <div className="bezel-inner">
                <img
                  src="https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=600&q=80"
                  alt="Portafilter dan kopi bubuk siap diseduh"
                  width="600"
                  height="600"
                  loading="lazy"
                />
              </div>
            </Reveal>

            <Reveal className="hand-note" delay={0.24}>
              dari hati,<br />untuk setiap cangkir
            </Reveal>
          </div>

          <div className="story-copy">
            <Reveal as="p" className="lead">
              Kopi Cakrawala lahir tahun 2018 di sebuah garasi kecil di Cihideung — bermodal satu
              mesin sangrai, dua meja kayu, dan keyakinan sederhana: kopi Indonesia pantas
              dinikmati dengan lebih pelan.
            </Reveal>
            <Reveal as="p" delay={0.06}>
              Hari ini kami bekerja langsung dengan petani di Gayo, Toraja, dan Flores. Setiap
              minggu biji disangrai dalam batch kecil, lalu diseduh satu per satu oleh barista
              yang mengenal rasanya di luar kepala.
            </Reveal>
            <Reveal as="p" delay={0.12}>
              Tapi yang membuat kami bertahan bukan hanya kopinya. Ini tentang percakapan yang
              tidak terburu-buru, laptop yang dibuka pagi dan ditutup sore, dan orang-orang yang
              datang sebagai tamu lalu pulang sebagai kawan.
            </Reveal>

            <Reveal as="blockquote" className="story-quote" delay={0.18}>
              “Kopi yang baik tidak perlu buru-buru. Ia hanya perlu diseduh dengan benar.”
              <cite>— Rangga, founder &amp; head roaster</cite>
            </Reveal>

            <div className="stats">
              {stats.map((stat, index) => (
                <Reveal className="stat" key={stat.label} delay={index * 0.07}>
                  {stat.plain ? (
                    <strong>{stat.value}</strong>
                  ) : (
                    <Counter value={stat.value} suffix={stat.suffix} decimal={stat.decimal} />
                  )}
                  <span>{stat.label}</span>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
