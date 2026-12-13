# Kopi Cakrawala — Specialty Coffee Experience

Website demo coffee shop premium untuk portofolio **Cakrawala Asa**. Dibangun ulang dari halaman statis menjadi aplikasi **React + Vite** dengan **Three.js** untuk scene biji kopi melayang, **Framer Motion** untuk animasi, dan **Lenis** untuk smooth scroll.

Live demo: **https://www.cakrawalaasa.cloud/cafe**

## Stack

- **React 19** + **Vite 8**
- **Three.js** — hero 3D: biji kopi, uap, debu, glow, parallax
- **Framer Motion** — reveal, stagger, page intro, toast, lightbox
- **Lenis** — smooth scrolling (menghormati reduce motion)
- **CSS design system** — token warna, tipografi, grid, komponen
- **ESLint + Prettier + GitHub Actions CI**
- **SEO** — meta lokal, Open Graph, JSON-LD `CafeOrCoffeeShop`, robots, sitemap, manifest

## Menjalankan

```bash
npm install
npm run dev        # http://localhost:5173
```

Build produksi:

```bash
npm run build      # output ke dist/
npm run preview    # cek hasil build di http://localhost:4173
```

Script lain:

```bash
npm run lint             # ESLint flat config
npm run format           # Prettier
npm run qa:screenshots   # screenshot desktop/mobile + cek console error
npm run qa:interactions  # tes menu mobile, tab menu, lightbox, form reservasi
```

> QA script memakai `puppeteer-core` dan Chrome lokal. Set `CHROME_PATH` bila lokasi Chrome berbeda.

## Struktur

```text
.
├── index.html                 # Entry Vite + meta SEO statis + JSON-LD fallback
├── public/                    # robots.txt, sitemap.xml, manifest, favicon, og-image
├── src/
│   ├── components/
│   │   ├── layout/            # Header, MobileMenu, Footer, Preloader, ScrollProgress, WA float
│   │   ├── sections/          # Hero, Marquee, Story, Menu, Process, Gallery, Testimonials, Visit, Agency
│   │   ├── seo/               # Seo: metadata & JSON-LD runtime
│   │   ├── three/             # CoffeeScene + factory scene + texture generator
│   │   └── ui/                # Button, Reveal, SectionHead, Eyebrow, Stars, Counter, Toast, Brand, Icons
│   ├── config/site.js         # Brand, kontak, alamat, jam buka, SEO default
│   ├── data/content.js        # Menu, galeri, testimoni, proses, statistik
│   ├── hooks/                 # useLenis, useScrolled, useOpenStatus, useMediaQuery, useBodyLock
│   ├── lib/                   # seo.js, whatsapp.js, format.js, constants.js
│   ├── styles/                # base.css (design system) + app.css (hero gelap, lightbox, dsb.)
│   ├── App.jsx
│   └── main.jsx
├── docs/                      # ARCHITECTURE.md, SEO.md
├── scripts/                   # screenshot & interaction QA
├── legacy/                    # versi statis lama (HTML/CSS/JS) sebagai arsip
└── .github/workflows/ci.yml   # lint + build di setiap push/PR
```

Penjelasan lengkap: [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) dan [`docs/SEO.md`](docs/SEO.md).

## Fitur

- **Hero 3D interaktif** — biji kopi melayang, uap, glow caramel, parallax pointer & scroll. Scene di-pause saat tidak terlihat dan dibersihkan saat unmount.
- **Animasi Framer Motion** — judul mask-reveal, cascade foto, scroll reveal, counter statistik, toast, lightbox.
- **Menu interaktif 4 kategori** — tab aksesibel (arrow/Home/End), hover/focus item mengganti foto panel, crossfade gambar, panel sticky di desktop.
- **Galeri + lightbox** — masonry responsif, navigasi keyboard, fokus manajemen.
- **Reservasi WhatsApp** — validasi form, tanggal minimum hari ini, pesan otomatis, toast status.
- **Jam buka live WIB** — status buka/tutup dihitung dari `Asia/Jakarta`.
- **Mobile menu full-screen** — stagger, body lock, `inert`, Escape untuk menutup, auto-close saat layar melebar.
- **SEO lengkap** — meta lokal, OG/Twitter, JSON-LD, sitemap, robots, manifest.
- **Aksesibilitas** — skip link, landmark, `aria-*`, focus visible, `prefers-reduced-motion`.

## Kustomisasi cepat

- **Brand, kontak, alamat, jam buka, canonical URL** → `src/config/site.js` (sekaligus memperbarui JSON-LD).
- **Menu, galeri, testimoni, statistik** → `src/data/content.js`.
- **Warna & tipografi** → variabel CSS di awal `src/styles/base.css`.
- **Komponen baru / override visual** → `src/styles/app.css`.
- **Nomor WhatsApp** → `src/config/site.js` (`contact.whatsapp`).
- **Scene 3D** → `src/components/three/coffeeSceneFactory.js` (jumlah biji, kecepatan, warna cahaya).
- **Meta statis, sitemap, robots** → `index.html`, `public/`.

## Deploy

### Vercel (standalone)

Repo sudah memiliki `vercel.json`:

```bash
npm run build
vercel --prod
```

`vercel.json` mengatur `outputDirectory: dist`, cache immutable untuk `/assets/*`, serta header keamanan dasar.

### Integrasi ke situs utama

Versi lama disalin sebagai file statis ke `public/cafe/` pada project utama. Dengan versi React, pilih salah satu:

1. **Deploy terpisah** ke `/cafe` (subpath) dan arahkan rewrite dari situs utama, atau
2. **Build lalu salin** hasil `dist/` ke `public/cafe/` pada project utama:

   ```bash
   npm run build
   # salin isi dist/ ke public/cafe/ pada project cakrawalaasa.cloud
   ```

   Pastikan `base` di `vite.config.js` tetap `"./"` agar aset relatif bekerja di subpath.

## Catatan demo

- Brand **Kopi Cakrawala** dan alamatnya fiktif, dibuat untuk showcase.
- Semua CTA reservasi/WhatsApp diarahkan ke nomor Cakrawala Asa agar calon klien bisa langsung menghubungi.
- Foto memakai Unsplash; untuk produksi ganti dengan foto asli di `public/images/` dan optimalkan ke WebP/AVIF.
- `legacy/` menyimpan versi statis pertama untuk referensi desain.

## Repo

```text
https://github.com/Cakrawala-Asa-Cloud/ContohCafeCakrawla
```

---

Dibuat oleh **Cakrawala Asa Indonesia** — [cakrawalaasa.cloud](https://www.cakrawalaasa.cloud)
