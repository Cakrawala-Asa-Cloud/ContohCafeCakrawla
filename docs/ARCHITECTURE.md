# Arsitektur — Kopi Cakrawala

Dokumen ini menjelaskan pembagian folder, aliran data, dan keputusan teknis utama.

## Stack

| Lapisan | Teknologi |
| --- | --- |
| UI | React 19 (JSX) |
| Build | Vite 8 |
| Animasi | Framer Motion + CSS keyframes |
| 3D | Three.js (custom scene, tanpa react-three-fiber) |
| Smooth scroll | Lenis |
| Styling | CSS modular (design system di `base.css`, lapisan baru di `app.css`) |
| SEO | Meta statis + JSON-LD generator + robots/sitemap/manifest |

## Struktur folder

```text
src/
├── components/
│   ├── layout/      Header, MobileMenu, Footer, Preloader, ScrollProgress, WhatsAppFloat
│   ├── sections/    Hero, Marquee, Story, MenuSection, Process, Gallery, Testimonials, Visit, Agency
│   ├── seo/         Seo (runtime metadata + JSON-LD)
│   ├── three/       CoffeeScene (React) + coffeeSceneFactory (Three.js) + textures
│   └── ui/          Button, Reveal, SectionHead, Eyebrow, Stars, Counter, Toast, Brand, Icons
├── config/          site.js — identitas brand, kontak, alamat, jam buka, SEO default
├── data/            content.js — menu, galeri, testimoni, proses, statistik
├── hooks/           useLenis, useScrolled, useOpenStatus, useMediaQuery, useBodyLock
├── lib/             seo.js, whatsapp.js, format.js, constants.js
├── styles/          base.css (design system lama) + app.css (hero gelap, lightbox, dsb.)
├── App.jsx          komposisi halaman + state menu/toast
└── main.jsx         entry React, import stylesheet
```

## Aliran data

1. **Konten** tidak ditulis di JSX. Menu, galeri, testimoni, dan proses berada di `src/data/content.js`. Brand, kontak, alamat, jam buka, dan metadata ada di `src/config/site.js`.
2. **Komponen** mengonsumsi data tersebut lewat import alias `@/`.
3. **SEO** membangun JSON-LD dari `config/site.js`, lalu memperbarui tag `#site-structured-data` yang sudah ada di `index.html`. Tidak ada duplikasi schema.
4. **Form reservasi** menyusun pesan lewat `lib/whatsapp.js`, membuka `wa.me`, dan memunculkan toast.

## Animasi

- `Reveal` membungkus konten dengan `whileInView`, blur + translate halus, `once: true`.
- Hero memakai stagger judul (mask reveal) dan entrance cascade untuk foto.
- Framer Motion `MotionConfig reducedMotion="user"` + media query CSS menghormati `prefers-reduced-motion`.
- Lenis hanya aktif jika pengguna tidak meminta reduce motion. Anchor link diarahkan ke `lenis.scrollTo` dengan offset.

## Scene Three.js

- `CoffeeScene.jsx` hanya mengelola canvas dan lifecycle React.
- `coffeeSceneFactory.js` membuat scene imperative: biji kopi melayang, uap, debu, glow, dan parallax pointer/scroll.
- Library `three` dimuat lazy (`import()`), sehingga bundle awal tetap ringan (±153 kB gzip) dan scene dimuat terpisah (±136 kB gzip).
- Scene berhenti saat tab tersembunyi atau canvas keluar viewport (`IntersectionObserver`), dan semua geometry/material/texture di-dispose saat unmount.
- Jika WebGL gagal, hero tetap tampil karena error ditangkap dan hanya di-log.

## Aksesibilitas

- Skip link, landmark semantik, `aria-*` pada tab menu, mobile menu `inert` saat tertutup, dan focus states.
- Lightbox galeri bisa ditutup dengan `Escape` dan dinavigasi dengan panah kiri/kanan.
- Semua tombol ikon memiliki `aria-label`; gambar memiliki alt deskriptif.
- Kontras teks di hero gelap dijaga dengan veil gradient.

## Performa

- Three.js di-split ke chunk terpisah.
- `loading="lazy"` untuk gambar di bawah fold, `fetchpriority="high"` untuk gambar hero.
- CSS tunggal (tanpa CSS-in-JS) agar tidak ada biaya runtime styling.
- Animasi hanya memakai `transform`/`opacity`/`filter` yang ramah compositor.
