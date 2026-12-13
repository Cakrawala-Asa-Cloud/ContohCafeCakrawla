/**
 * Konfigurasi tunggal brand & bisnis.
 * Semua komponen membaca dari sini supaya rebranding cukup satu file.
 */
export const site = {
  name: "Kopi Cakrawala",
  tagline: "Specialty Coffee · Tasikmalaya",
  description:
    "Specialty coffee, manual brew, dan house pastry di Cihideung, Tasikmalaya. Biji lokal Nusantara, disangrai mingguan, diseduh dengan tangan.",
  url: "https://www.cakrawalaasa.cloud/cafe",
  language: "id-ID",
  since: 2018,
  themeColor: "#1e140d",
  ogImage: "https://www.cakrawalaasa.cloud/cafe/og-image.jpg",
  contact: {
    phone: "+62 813-8543-5612",
    whatsapp: "6281385435612",
    email: "hello@kopicakrawala.id",
    instagram: "https://instagram.com/kopicakrawala",
    maps: "https://maps.google.com/?q=Tasikmalaya",
  },
  address: {
    street: "Jl. Cihideung No. 12",
    district: "Cihideung",
    city: "Tasikmalaya",
    region: "Jawa Barat",
    postalCode: "46126",
    country: "ID",
    geo: { lat: -7.3274, lng: 108.2207 },
  },
  hours: {
    label: "Buka setiap hari",
    schedule: [
      { days: "Senin – Kamis", value: "07.00 – 22.00", open: 7, close: 22 },
      { days: "Jumat – Sabtu", value: "07.00 – 23.00", open: 7, close: 23 },
      { days: "Minggu", value: "08.00 – 22.00", open: 8, close: 22 },
    ],
  },
  demo: {
    agency: "Cakrawala Asa Indonesia",
    url: "https://www.cakrawalaasa.cloud",
    github: "https://github.com/Cakrawala-Asa-Cloud/ContohCafeCakrawla",
  },
};
