import { site } from "@/config/site";

/** Susun pesan reservasi yang rapi untuk WhatsApp. */
export function buildReservationMessage({ name, date, time, guests, note }) {
  return [
    `Halo ${site.name}! Saya ingin reservasi meja.`,
    "",
    `Nama: ${name}`,
    `Tanggal: ${date}`,
    `Jam: ${time}`,
    `Jumlah: ${guests}`,
    `Catatan: ${note || "-"}`,
    "",
    "(Pesan dari demo website Kopi Cakrawala oleh Cakrawala Asa.)",
  ].join("\n");
}

/** Buat link wa.me dengan pesan ter-encode. */
export function whatsappLink(message, number = site.contact.whatsapp) {
  if (!message) return `https://wa.me/${number}`;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/** Pesan default untuk CTA mengambang. */
export const defaultReservationMessage =
  "Halo Kopi Cakrawala, saya ingin reservasi meja.";
