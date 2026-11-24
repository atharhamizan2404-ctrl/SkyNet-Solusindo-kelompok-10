# SkyNet Solusindo — Website Resmi

Website resmi perusahaan jasa servis, perawatan, dan peningkatan performa komputer serta laptop **SkyNet Solusindo** (Surakarta). Dibangun dengan arsitektur modern, futuristik, responsif, berkecepatan tinggi, dan berorientasi pada kepuasan pelanggan.

---

## 🚀 Fitur Utama

1. **Desain Modern & Futuristik (Inspirasi Nebula)**
   - Komposisi visual teknologi dengan aksen cyan, glow, dan grid sirkuit.
   - Tipografi yang tegas, ruang kosong proporsional, serta micro-interactions yang halus.
   - Sesuai dengan pedoman aksesibilitas dan `prefers-reduced-motion`.

2. **Identitas & Logo Resmi**
   - Menggunakan logo resmi SkyNet Solusindo (`public/images/skynet-solusindo-logo.jpeg`).
   - Proporsi terjaga rapi dengan `object-fit: contain` pada container navy.
   - Tampil optimal di Navbar, Footer, dan Favicon browser.

3. **Multi-Tema (Light, Dark, & System Mode)**
   - **Light Mode**: Latar putih bersih (`#FFFFFF` & `#F8FAFC`), teks `#111827`, aksen cyan `#06B6D4`.
   - **Dark Mode**: Latar navy gelap (`#0B1120` & `#172033`), teks `#F8FAFC`, aksen cyan `#22D3EE`.
   - **System Mode**: Otomatis menyesuaikan preferensi tema perangkat / sistem operasi.
   - Bebas kedipan (anti-flicker) dan tersimpan di `localStorage`.

4. **Multi-Bahasa (Hanya ID & EN)**
   - 🇮🇩 **Bahasa Indonesia (`id`)** sebagai bahasa utama/default.
   - 🇬🇧 **English (`en`)** sebagai bahasa alternatif profesional.
   - Seluruh section, card, tombol, formulir, notifikasi, hingga percakapan chatbot ikut berubah bahasa secara instan.
   - Tersimpan di `localStorage` dan menyinkronkan atribut `<html lang="...">`.

5. **5 Layanan Inti Terstruktur**
   - Servis dan Perawatan Komputer/Laptop.
   - Upgrade RAM dan SSD.
   - Instalasi Sistem Operasi.
   - Penghapusan Virus dan Malware.
   - Troubleshooting Hardware dan Software.
   - Setiap layanan dilengkapi tombol WhatsApp dengan pesan awal yang disesuaikan secara otomatis.

6. **Dokumentasi Portofolio & Lightbox Interaktif**
   - Filter kategori pengerjaan.
   - Lightbox modal dengan navigasi keyboard (panah kiri/kanan dan tombol ESC) serta tombol navigasi sentuh.
   - Penjelasan transparan dan jujur mengenai alur penanganan teknis.

7. **SkyNet AI Assistant (Chatbot Cerdas)**
   - Panduan troubleshooting awal yang aman (BSOD, laptop lambat, panas berlebih, virus).
   - Penjelasan komparasi RAM vs SSD.
   - Rekomendasi layanan sesuai keluhan.
   - Rangkuman masalah otomatis yang siap dikirim langsung ke WhatsApp teknisi.
   - Label status transparan: **Demo Mode (Smart FAQ)** atau **Gemini AI Aktif**.
   - Peringatan keamanan: tidak meminta password dan menyarankan backup data sebelum tindakan hardware.

8. **Integrasi WhatsApp & Kontak Lengkap**
   - Nomor WhatsApp resmi: `+62 858-6814-0539` (https://wa.me/6285868140539).
   - Alamat workshop: *Jl. Digital Nusantara No. 18 , Kelurahan Manahan, Kecamatan Banjarsari, Kota Surakarta, Jawa Tengah 57139*.
   - Tombol pencarian Google Maps resmi berbasis alamat.
   - Formulir konsultasi interaktif dengan validasi input yang otomatis merangkum pesan ke WhatsApp.

----

## 🛠️ Teknologi yang Digunakan

- **React 18** + **TypeScript**
- **Vite 5** (Fast HMR & Optimized Bundling)
- **Tailwind CSS 3** (Custom theme colors & futuristic styling)
- **i18next** & **react-i18next** (Sistem lokalisasi bahasa)
- **Lucide React** (Ikon vektor modern & tajam)

---

## 💻 Cara Menjalankan Proyek

### 1. Jalankan Server Pengembangan (Dev Server)
```bash
npm run dev
```
Akses website di browser: `http://localhost:3000`

### 2. Build untuk Produksi
```bash
npm run build
```
Hasil build akan tersimpan di folder `dist/` dan siap di-deploy ke Vercel, Netlify, atau web hosting mana pun.

### 3. Preview Hasil Build
```bash
npm run preview
```

---

## ⚙️ Konfigurasi Tambahan (Opsional)

Jika ingin menghubungkan SkyNet AI Assistant ke Google Gemini API secara langsung:
1. Buat file `.env` di root proyek:
   ```env
   VITE_GEMINI_API_KEY=your_gemini_api_key_here
   ```
2. Tanpa API key pun, chatbot otomatis berjalan dalam **Demo Mode (FAQ Cerdas)** dengan respon troubleshooting lengkap dan transfer pesan ke WhatsApp teknisi.

