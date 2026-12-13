# Batik Benhur — Brand & Commerce Website

MVP v1.0 — React + TypeScript + Vite + Tailwind CSS

## 🚀 Memulai Development

```bash
npm install
npm run dev
```

Buka [http://localhost:5173](http://localhost:5173) di browser.

## 📁 Struktur Proyek

```
src/
├── config/
│   └── site.ts          # Konfigurasi terpusat (WhatsApp, sosmed, kontak)
├── context/
│   └── CartContext.tsx  # State keranjang belanja (localStorage persistent)
├── data/
│   ├── products.ts      # Data produk retail (12 sampel)
│   ├── portfolio.ts     # Data portofolio seragam custom (6 sampel)
│   ├── testimonials.ts  # Data testimoni
│   └── faq.ts           # Data FAQ retail + custom
├── components/
│   ├── Header.tsx       # Navigasi + CartDrawer trigger
│   ├── Footer.tsx       # Footer lengkap
│   ├── CartDrawer.tsx   # Slide-in cart panel
│   ├── ProductCard.tsx  # Kartu produk
│   ├── Logo.tsx         # Komponen logo
│   ├── SectionHeader.tsx
│   ├── StarRating.tsx
│   └── Toast.tsx
└── pages/
    ├── HomePage.tsx     # 13 seksi beranda
    ├── ShopPage.tsx     # Katalog + filter + search + sort
    ├── ProductDetailPage.tsx
    ├── CartPage.tsx
    ├── CheckoutPage.tsx # WhatsApp checkout
    ├── CustomUniformPage.tsx
    ├── AboutPage.tsx
    └── ContactPage.tsx
```

## ⚙️ Konfigurasi Sebelum Go Live

Edit `src/config/site.ts`:

```ts
whatsappNumber: '6282135222260',  // ← Ganti dengan nomor WA bisnis
instagram: 'https://www.instagram.com/batik.benhur', // ← Update
shopee: 'https://shopee.co.id/batikbenhurpekalongan#product_list',         // ← Update
address: 'Jl. Slamet No.39, Bendan, Kec. Pekalongan Bar., Kota Pekalongan, Jawa Tengah 51119',          // ← Update
```

## 🛒 Alur Pemesanan (MVP)

1. Pembeli memilih produk → tambah ke keranjang
2. Keranjang disimpan di `localStorage`  
3. Checkout: isi nama, telepon, alamat
4. Sistem generate pesan WhatsApp ter-URL-encode
5. Dibuka di WhatsApp → langsung ke nomor bisnis

Tidak ada payment gateway palsu. Semua transaksi via WhatsApp.

## 📦 Build Produksi

```bash
npm run build
npm run preview
```

## 🔧 Tech Stack

- **React 18** + **TypeScript** + **Vite**
- **Tailwind CSS** — Design tokens di `tailwind.config.js`
- **React Router v6** — Client-side routing
- **Lucide React** — Icon library
- **localStorage** — Cart persistence
