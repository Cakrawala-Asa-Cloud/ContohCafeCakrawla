import { useRef, useState } from "react";
import { site } from "@/config/site";
import { formatDateID, todayISO } from "@/lib/format";
import { buildReservationMessage, whatsappLink } from "@/lib/whatsapp";
import { useOpenStatus } from "@/hooks/useOpenStatus";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { Button } from "@/components/ui/Button";
import { ArrowIcon } from "@/components/ui/Icons";

const initialForm = {
  name: "",
  date: "",
  time: "",
  guests: "",
  note: "",
};

/** Kunjungi + form reservasi WhatsApp + peta. */
export function Visit({ onToast }) {
  const [form, setForm] = useState(initialForm);
  const formRef = useRef(null);
  const dateMin = todayISO();
  const openStatus = useOpenStatus();

  const onChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const onSubmit = (event) => {
    event.preventDefault();

    if (!formRef.current?.checkValidity()) {
      formRef.current?.reportValidity();
      return;
    }

    const message = buildReservationMessage({
      name: form.name.trim(),
      date: formatDateID(form.date),
      time: form.time,
      guests: form.guests,
      note: form.note.trim(),
    });

    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
    onToast?.("Membuka WhatsApp — reservasi kamu siap dikirim.");
    setForm(initialForm);
  };

  return (
    <section className="section visit" id="kunjungi">
      <div className="container">
        <div className="visit-grid">
          <div className="visit-copy">
            <SectionHead
              eyebrow="06 — Kunjungi"
              title={
                <>
                  Mampir, ya.<br />
                  <em>Kami simpan kursi untukmu.</em>
                </>
              }
            />

            <div className="visit-details">
              <Reveal className="detail-block">
                <span className="detail-label">Alamat</span>
                <p>
                  {site.address.street}, {site.address.district},<br />
                  {site.address.city}, {site.address.region} {site.address.postalCode}
                </p>
                <a
                  className="detail-link"
                  href={site.contact.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Buka di Google Maps <ArrowIcon />
                </a>
              </Reveal>

              <Reveal className="detail-block" delay={0.06}>
                <span className="detail-label">Jam buka</span>
                <p className={`open-pill${openStatus.startsWith("Buka") ? " is-open" : ""}`}>
                  <span aria-hidden="true" />
                  {openStatus}
                </p>
                <ul className="hours">
                  {site.hours.schedule.map((row) => (
                    <li key={row.days}>
                      <span>{row.days}</span>
                      <span>{row.value}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal className="detail-block" delay={0.12}>
                <span className="detail-label">Kontak</span>
                <p>
                  <a
                    className="detail-link detail-link--inline"
                    href={`https://wa.me/${site.contact.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp
                  </a>
                  {" · "}
                  <a
                    className="detail-link detail-link--inline"
                    href={site.contact.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Instagram
                  </a>
                </p>
                <p className="detail-muted">{site.contact.email}</p>
              </Reveal>
            </div>
          </div>

          <Reveal className="reservation-wrap" delay={0.1}>
            <div className="bezel reservation-bezel">
              <div className="bezel-inner reservation-card">
                <div className="reservation-head">
                  <p className="reservation-kicker">Reservasi meja</p>
                  <h3>Pesan tempat<br /><em>sebelum datang.</em></h3>
                  <p>Isi detailnya, kami akan konfirmasi lewat WhatsApp.</p>
                </div>

                <form id="reservationForm" ref={formRef} onSubmit={onSubmit} noValidate>
                  <div className="field">
                    <label htmlFor="name">Nama</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Nama kamu"
                      autoComplete="name"
                      value={form.name}
                      onChange={onChange}
                      required
                    />
                  </div>

                  <div className="field-row">
                    <div className="field">
                      <label htmlFor="date">Tanggal</label>
                      <input
                        id="date"
                        name="date"
                        type="date"
                        min={dateMin}
                        value={form.date}
                        onChange={onChange}
                        required
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="time">Jam</label>
                      <select id="time" name="time" value={form.time} onChange={onChange} required>
                        <option value="" disabled>Pilih jam</option>
                        {["07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00"].map((time) => (
                          <option key={time} value={time}>{time}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="field">
                    <label htmlFor="guests">Jumlah orang</label>
                    <select id="guests" name="guests" value={form.guests} onChange={onChange} required>
                      <option value="" disabled>Pilih jumlah</option>
                      {["1–2 orang", "3–4 orang", "5–6 orang", "7+ orang"].map((guests) => (
                        <option key={guests} value={guests}>{guests}</option>
                      ))}
                    </select>
                  </div>

                  <div className="field">
                    <label htmlFor="note">Catatan <span>(opsional)</span></label>
                    <textarea
                      id="note"
                      name="note"
                      rows="3"
                      placeholder="Meja dekat jendela, ulang tahun, dll."
                      value={form.note}
                      onChange={onChange}
                    />
                  </div>

                  <Button className="btn--full" type="submit">Kirim Reservasi</Button>

                  <p className="form-note">
                    Demo website — reservasi diteruskan ke WhatsApp Cakrawala Asa.
                  </p>
                </form>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal className="map-frame bezel">
          <div className="bezel-inner">
            <iframe
              title="Lokasi Kopi Cakrawala di Tasikmalaya"
              src="https://www.google.com/maps?q=Tasikmalaya%2C%20Jawa%20Barat&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="map-caption">
              <span className="map-dot" aria-hidden="true" />
              <span>Cihideung, Tasikmalaya — 5 menit dari Alun-Alun Kota</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
