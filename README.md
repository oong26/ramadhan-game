# 🌙 Ramadan Quest

Game pertanyaan seru seputar bulan Ramadan yang dapat dimainkan bersama keluarga dan teman. Setiap pertanyaan tidak memiliki opsi jawaban — pemain menjawab dengan cerita dan versi mereka sendiri!

## ✨ Fitur

- 🎲 **50+ pertanyaan** seputar Ramadan
- 🗂️ **6 kategori**: Ibadah, Cerita & Kenangan, Makanan & Sahur, Keluarga & Sosial, Tantangan Ramadan, Hikmah & Refleksi
- 📱 **PWA Ready** — bisa diinstall di HP seperti aplikasi native
- 🌙 **Desain bertema Ramadan** yang elegan dengan animasi bintang
- 📴 **Offline support** setelah pertama kali dibuka
- 🎯 **10 pertanyaan per ronde** dengan progres yang terlihat
- 💬 **Jawab bebas** — tidak ada jawaban benar atau salah!

## 🚀 Cara Menjalankan

### Prerequisites
- Node.js 18+
- npm / yarn / pnpm

### Instalasi

```bash
# Clone atau buat folder proyek
cd ramadan-game

# Install dependencies
npm install

# Jalankan development server
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

### Production Build

```bash
npm run build
npm start
```

## 📱 Setup PWA

PWA sudah dikonfigurasi menggunakan `next-pwa`. Icons perlu digenerate terlebih dahulu:

```bash
# Install canvas (untuk generate icons)
npm install canvas --save-dev

# Generate icons
node scripts/generate-icons.js
```

Atau buat icons manual dengan ukuran: 72, 96, 128, 144, 152, 192, 384, 512 px dan letakkan di `/public/icons/`.

Pada production build, service worker akan otomatis terdaftar dan app dapat diinstall di perangkat mobile.

## 📁 Struktur Proyek

```
ramadan-game/
├── app/
│   ├── layout.tsx      # Root layout + PWA meta tags
│   ├── page.tsx        # Halaman utama (game logic + UI)
│   └── globals.css     # Global styles & animations
├── components/
│   └── StarsBackground.tsx   # Animasi bintang di background
├── data/
│   └── questions.ts    # 50+ pertanyaan + helper functions
├── public/
│   ├── manifest.json   # PWA manifest
│   ├── icon.svg        # SVG icon
│   └── icons/          # PWA icons (generate via script)
├── scripts/
│   └── generate-icons.js   # Script generate PWA icons
├── next.config.js      # Next.js + PWA config
└── tailwind.config.ts  # Tailwind CSS config
```

## 🎮 Cara Bermain

1. **Buka aplikasi** di browser atau install sebagai PWA
2. **Pilih mode**: Semua Kategori atau pilih kategori spesifik
3. **Baca pertanyaan** yang muncul
4. **Jawab dengan cerita/pengalaman sendiri** — bagikan ke teman atau keluarga!
5. **Lanjut** ke pertanyaan berikutnya
6. Selesaikan **10 pertanyaan** per ronde

## 🛠️ Menambah Pertanyaan

Edit file `data/questions.ts` dan tambahkan objek pertanyaan baru:

```typescript
{
  id: 51,              // ID unik
  category: "ibadah", // Salah satu dari 6 kategori
  emoji: "🕌",
  question: "Pertanyaan kamu di sini...",
  difficulty: "mudah", // "mudah" | "sedang" | "sulit"
}
```

## 📦 Dependencies

- **Next.js 14** — React framework
- **next-pwa** — PWA support dengan service worker
- **Tailwind CSS** — Utility CSS
- **Google Fonts** — Amiri (Arabic), Playfair Display, Lato

---

*Semoga Ramadanmu penuh berkah! رَمَضَانُ كَرِيمٌ* 🌙
