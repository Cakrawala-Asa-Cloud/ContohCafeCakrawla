# SEO — Kopi Cakrawala

Checklist dan penjelasan implementasi SEO pada demo ini.

## Metadata statis

Berada di `index.html` agar terbaca crawler tanpa eksekusi JavaScript:

- `title`, `description`, `author`, `robots`, `canonical`
- Open Graph lengkap (`og:locale`, `og:type`, `og:image` 1200×630, `og:image:alt`)
- Twitter Card (`summary_large_image`)
- Local SEO: `geo.region`, `geo.placename`, `geo.position`, `ICBM`
- `theme-color`, favicon SVG, apple touch icon, web manifest
- Preload gambar hero untuk LCP

`src/components/seo/Seo.jsx` menyegarkan title, description, canonical, OG/Twitter, dan JSON-LD dari `src/config/site.js`. Nilai statis tetap menjadi fallback.

## Structured data (JSON-LD)

`src/lib/seo.js` menghasilkan `@graph`:

- `CafeOrCoffeeShop` — nama, deskripsi, telepon, email, alamat, geo, jam buka, harga, `acceptsReservations`, `hasMenu`, `aggregateRating`, sosial media
- `WebSite` — identitas situs dan publisher
- `WebPage` — halaman utama, `isPartOf`, `about`, gambar utama

Tag statis memiliki `id="site-structured-data"`; React memperbarui isinya, bukan menambah tag baru. Validasi di [Rich Results Test](https://search.google.com/test/rich-results).

## File publik

| File | Fungsi |
| --- | --- |
| `public/robots.txt` | Allow semua halaman, blokir `/legacy/`, menunjuk sitemap |
| `public/sitemap.xml` | Satu URL utama + image sitemap |
| `public/site.webmanifest` | Nama, warna tema, ikon, mode standalone |
| `public/og-image.jpg` | Gambar social 1200×630 (lokal, bukan hotlink) |
| `public/favicon.svg` | Ikon vektor |

## Checklist sebelum deploy ke domain baru

1. Ubah `site.url` di `src/config/site.js`, `canonical`, `og:url`, dan URL di `public/sitemap.xml` + `public/robots.txt`.
2. Pastikan `og-image.jpg` dapat diakses absolut (`https://domain/cafe/og-image.jpg`).
3. Verifikasi schema di Rich Results Test.
4. Submit sitemap di Google Search Console dan Bing Webmaster Tools.
5. Cek kecepatan lewat PageSpeed Insights; target LCP < 2,5 s dan CLS < 0,1.
6. Perbarui `lastmod` sitemap saat konten berubah.
7. Ganti foto Unsplash dengan foto asli berukuran teroptimasi (WebP/AVIF) untuk produksi.

## Catatan GEO / AI search

- Deskripsi singkat dan faktual (alamat, jam buka, harga) tersedia di teks dan schema, memudahkan kutipan oleh AI Overviews/ChatGPT.
- Halaman tidak bergantung penuh pada JavaScript untuk metadata utama.
- Brand, lokasi, dan layanan disebut konsisten di hero, cerita, kunjungi, dan footer.
