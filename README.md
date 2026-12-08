# Kopi Cakrawala — Coffee Shop Website Demo

Website demo coffee shop premium untuk portofolio **Cakrawala Asa**. Dibuat sebagai halaman statis mandiri (tanpa build step) supaya mudah dipreview, dijadikan contoh penawaran, lalu diintegrasikan ke `cakrawalaasa.cloud`.

Live demo: **https://www.cakrawalaasa.cloud/cafe**

## Preview

Buka langsung:

```bash
start index.html
```

Atau jalankan server statis lokal:

```bash
npx serve .
# buka http://localhost:3000
```

## Struktur

```
.
├── index.html   # Markup, SEO meta, JSON-LD LocalBusiness/CafeOrCoffeeShop
├── styles.css   # Design system, layout, animasi, responsive
├── script.js    # Nav, tabs menu, hover/tap foto panel, reservasi WA, jam buka live
├── README.md
```

## Fitur

- Desain editorial luxury: warm cream, espresso, aksen caramel, tipografi Fraunces + Manrope, grain overlay.
- Hero asimetris dengan image cascade, orbit badge, dan rating Google.
- Marquee, cerita brand, statistik, menu interaktif 4 kategori.
- Hover item menu (desktop) atau ketuk item (mobile) untuk mengganti foto di panel kanan.
- Panel foto sticky di HP supaya perubahan foto selalu terlihat saat daftar menu di-scroll.
- Galeri masonry responsif dengan caption.
- Testimoni + rating, jam buka live berdasarkan WIB.
- Form reservasi yang menyusun pesan WhatsApp otomatis.
- Floating WhatsApp CTA yang muncul setelah scroll dan sembunyi saat footer terlihat.
- Mobile menu full-screen dengan animasi stagger.
- Menghormati `prefers-reduced-motion`, focus state, dan semantic markup.
- SEO: Open Graph, Twitter Card, JSON-LD `CafeOrCoffeeShop`.

## Kustomisasi cepat

- **Warna & font**: ubah CSS variables di bagian atas `styles.css`.
- **Menu & harga**: edit markup `.menu-row` di `index.html` dan objek `menuData` di `script.js` untuk gambar tiap tab.
- **Nomor WhatsApp**: cari `6281385435612` di `index.html` dan `script.js` (form + floating CTA + link kontak).
- **Alamat, jam buka, sosial media**: edit di section `#kunjungi`, footer, dan JSON-LD.
- **Foto**: saat ini memakai URL Unsplash. Untuk produksi, ganti dengan foto asli coffee shop dan simpan di folder `images/` agar tidak bergantung pada pihak ketiga.

## Catatan demo

- Brand **Kopi Cakrawala** dan alamatnya fiktif, dibuat untuk showcase.
- Semua CTA reservasi/WhatsApp diarahkan ke nomor Cakrawala Asa agar calon klien bisa langsung menghubungi.
- Canonical/OG URL menggunakan `https://www.cakrawalaasa.cloud/cafe` (tanpa trailing slash, mengikuti pengaturan `cleanUrls` di Vercel). Sesuaikan jika halaman dipindahkan.
- Jika diintegrasikan ke aplikasi React/Vite utama, section-section bisa dipecah menjadi komponen dan CSS dipindahkan ke design system project. Halaman ini sengaja standalone agar tidak mengganggu build utama.

## Repo & deploy

Repo ini adalah sumber utama (source of truth) untuk halaman demo:

```text
https://github.com/Cakrawala-Asa-Cloud/ContohCafeCakrawla
```

Untuk tampil di website utama, file di repo ini disalin ke `public/cafe/` pada project `cakrawalaasa.cloud`, lalu project utama di-build dan di-deploy manual:

```bash
npm run build
vercel --prod
```

---

Dibuat oleh **Cakrawala Asa Indonesia** — [cakrawalaasa.cloud](https://www.cakrawalaasa.cloud)
