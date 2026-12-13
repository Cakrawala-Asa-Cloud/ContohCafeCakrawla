/* Konten Kopi Cakrawala — sumber data tunggal untuk semua komponen */

export const navLinks = [
  { href: "#cerita", label: "Cerita", index: "01" },
  { href: "#menu", label: "Menu", index: "02" },
  { href: "#ruang", label: "Ruang", index: "03" },
  { href: "#kunjungi", label: "Kunjungi", index: "04" },
];

export const menuTabs = [
  { key: "signature", label: "Signature" },
  { key: "manual", label: "Manual Brew" },
  { key: "nonkopi", label: "Non-Kopi" },
  { key: "pastry", label: "Pastry" },
];

export const menu = {
  signature: {
    img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
    alt: "Dua cangkir latte dengan latte art di atas meja kayu",
    tag: "Signature",
    caption:
      "Dari espresso klasik sampai kreasi susu gula aren — ini yang paling sering dipesan.",
    items: [
      {
        name: "Es Kopi Cakrawala",
        tag: "Best seller",
        price: "28K",
        desc: "Double shot espresso, susu segar, dan gula aren cair.",
        img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=500&q=75",
      },
      {
        name: "Cappuccino Cakrawala",
        price: "32K",
        desc: "Espresso seimbang, steamed milk, dan foam tebal.",
        img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=500&q=75",
      },
      {
        name: "Latte Vanila",
        price: "34K",
        desc: "Latte lembut dengan vanila bourbon dan susu segar.",
        img: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=500&q=75",
      },
      {
        name: "Mocha Rimba",
        tag: "Baru",
        price: "36K",
        desc: "Dark chocolate, espresso, dan taburan cokelat serut.",
        img: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=500&q=75",
      },
      {
        name: "Affogato Senja",
        price: "33K",
        desc: "Es krim vanila disiram double shot espresso panas.",
        img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=500&q=75",
      },
      {
        name: "Kopi Tubruk Warisan",
        price: "22K",
        desc: "Robusta-arabika sangrai gelap, diseduh cara nenek.",
        img: "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=500&q=75",
      },
    ],
  },
  manual: {
    img: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=800&q=80",
    alt: "Peralatan pour over dan kopi yang sedang diseduh manual",
    tag: "Manual Brew",
    caption:
      "Biji tunggal yang diseduh dengan V60, Chemex, atau Aeropress. Tanya barista untuk pilihan hari ini.",
    items: [
      {
        name: "V60 Gayo",
        tag: "Best seller",
        price: "30K",
        desc: "Catatan jeruk manis, madu, dan aftertaste teh hitam.",
        img: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=500&q=75",
      },
      {
        name: "V60 Toraja",
        price: "32K",
        desc: "Body tebal, rempah hangat, dan manis karamel.",
        img: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=500&q=75",
      },
      {
        name: "Japanese Iced Coffee",
        price: "34K",
        desc: "Diseduh langsung di atas es untuk aroma yang bersih.",
        img: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=500&q=75",
      },
      {
        name: "Cold Brew 12 Jam",
        price: "35K",
        desc: "Ekstraksi dingin semalaman, rendah asam, menyegarkan.",
        img: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=500&q=75",
      },
      {
        name: "Chemex Flores",
        price: "38K",
        desc: "Floral, jeruk bali, dan tekstur ringan seperti teh.",
        img: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=500&q=75",
      },
      {
        name: "Aeropress House",
        price: "28K",
        desc: "Blend house dengan body bulat dan manis cokelat.",
        img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=500&q=75",
      },
    ],
  },
  nonkopi: {
    img: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=800&q=80",
    alt: "Matcha latte dengan latte art di atas meja kayu",
    tag: "Non-Kopi",
    caption: "Untuk yang datang bukan karena kafein. Tetap dibuat dengan hati yang sama.",
    items: [
      {
        name: "Matcha Lereng",
        price: "32K",
        desc: "Matcha upacara, susu segar, dan sedikit madu bunga.",
        img: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=500&q=75",
      },
      {
        name: "Cokelat Senja",
        price: "30K",
        desc: "Dark chocolate 70% cair dengan susu hangat.",
        img: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=500&q=75",
      },
      {
        name: "Teh Melati Dingin",
        price: "24K",
        desc: "Teh melati seduh dingin, lemon, dan sirup bunga.",
        img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=500&q=75",
      },
      {
        name: "Lemon Tea Herbal",
        price: "26K",
        desc: "Lemon segar, teh hitam, dan daun mint.",
        img: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=500&q=75",
      },
      {
        name: "Strawberry Fields",
        price: "30K",
        desc: "Stroberi, susu, dan yoghurt segar yang lembut.",
        img: "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=500&q=75",
      },
      {
        name: "Pandan Latte",
        tag: "Favorit",
        price: "32K",
        desc: "Pandan wangi, susu, dan espresso tanpa kafein.",
        img: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=500&q=75",
      },
    ],
  },
  pastry: {
    img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80",
    alt: "Croissant butter yang baru dipanggang",
    tag: "Pastry",
    caption: "Dipanggang setiap pagi di dapur kami sendiri. Selama stok masih ada.",
    items: [
      {
        name: "Butter Croissant",
        tag: "Fresh",
        price: "25K",
        desc: "72 lapisan mentega, dipanggang setiap pagi.",
        img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=500&q=75",
      },
      {
        name: "Almond Croissant",
        price: "30K",
        desc: "Croissant butter dengan krim almond dan gula halus.",
        img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=500&q=75",
      },
      {
        name: "Pain au Chocolat",
        price: "28K",
        desc: "Pastry berlapis dengan dua batang dark chocolate.",
        img: "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=500&q=75",
      },
      {
        name: "Cinnamon Roll",
        price: "26K",
        desc: "Kayu manis, gula palem, dan cream cheese glaze.",
        img: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=500&q=75",
      },
      {
        name: "Sourdough Toast",
        price: "32K",
        desc: "Roti asam panggang, mentega, dan selai buah musiman.",
        img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=500&q=75",
      },
      {
        name: "Banana Bread",
        price: "24K",
        desc: "Pisang matang, walnut, dan sedikit kayu manis.",
        img: "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=500&q=75",
      },
    ],
  },
};

export const stats = [
  { value: 2018, suffix: "", label: "Berdiri di Tasikmalaya", plain: true },
  { value: 12, suffix: "+", label: "Single origin Nusantara" },
  { value: 4.9, suffix: "", label: "Rating di Google", decimal: true },
  { value: 100, suffix: "%", label: "Biji lokal" },
];

export const process = [
  {
    num: "01",
    title: "Pilih",
    desc: "Kami bekerja langsung dengan petani di Gayo, Toraja, dan Flores untuk biji terbaik musim ini.",
  },
  {
    num: "02",
    title: "Sangrai",
    desc: "Roasting mingguan dalam batch kecil agar karakter tiap origin tetap terjaga.",
  },
  {
    num: "03",
    title: "Seduh",
    desc: "Manual brew dan espresso dengan resep yang kami uji dan cicipi setiap hari.",
  },
  {
    num: "04",
    title: "Nikmati",
    desc: "Duduk, tarik napas, dan biarkan pagi berjalan sedikit lebih pelan dari biasanya.",
  },
];

export const gallery = [
  {
    src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80",
    alt: "Ruang utama coffee shop dengan meja panjang dan tanaman",
    caption: "Meja panjang dekat jendela",
    size: "wide",
  },
  {
    src: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=800&q=80",
    alt: "Sudut cafe dengan lampu gantung dan kursi kayu",
    caption: "Sudut tenang di lantai dua",
    size: "tall",
  },
  {
    src: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=900&q=80",
    alt: "Bar kopi dengan mesin espresso dan rak cangkir",
    caption: "Bar tempat cerita dimulai",
  },
  {
    src: "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=1000&q=80",
    alt: "Etalase pastry dengan aneka roti dan croissant",
    caption: "Aroma sangrai setiap Selasa",
  },
  {
    src: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=900&q=80",
    alt: "Secangkir kopi dengan latte art di meja kayu",
    caption: "Cangkir yang tidak pernah buru-buru",
  },
  {
    src: "https://images.unsplash.com/photo-1559496417-e7f25cb247f3?auto=format&fit=crop&w=900&q=80",
    alt: "Es kopi susu dengan lapisan susu dan espresso",
    caption: "Es kopi untuk sore yang panjang",
  },
  {
    src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
    alt: "Tiga cangkir kopi dengan latte art dipegang bersama",
    caption: "Tiga cangkir, satu percakapan",
  },
  {
    src: "https://images.unsplash.com/photo-1524350876685-274059332603?auto=format&fit=crop&w=900&q=80",
    alt: "Karung berisi biji kopi sangrai",
    caption: "Biji dari petani, langsung ke roastery",
  },
  {
    src: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=900&q=80",
    alt: "Latte art dituang ke dalam cangkir kopi",
    caption: "Latte art, dituang dengan tangan",
  },
];

export const testimonials = [
  {
    quote:
      "Es kopi susunya juara, tapi yang bikin balik lagi adalah suasananya. Tenang, wangi, dan pelayanannya hangat.",
    name: "Sarah A.",
    meta: "Google review · 2 minggu lalu",
  },
  {
    quote:
      "Tempat kerja favorit di Tasikmalaya. Wifi kencang, colokan di mana-mana, dan croissant-nya selalu fresh.",
    name: "Dimas P.",
    meta: "Google review · 1 bulan lalu",
  },
  {
    quote:
      "Single origin Gayo-nya diseduh dengan sangat hati-hati. Bisa ngobrol langsung sama baristanya dan belajar banyak.",
    name: "Rani K.",
    meta: "Google review · 2 bulan lalu",
  },
];
