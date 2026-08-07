# 🌌 SEVASTARA - SDGs Sosial Pencegahan Kenakalan Remaja

Selamat datang di repositori resmi **SEVASTARA**, sebuah platform digital kepedulian sosial SDGs yang berfokus pada **edukasi dan solusi masalah kenakalan remaja & pergaulan bebas** di Indonesia. 

Proyek ini dibangun untuk mendukung pembangunan berkelanjutan **SDG Target 3 (Kehidupan Sehat & Sejahtera)** dan **SDG Target 16 (Perdamaian, Keadilan, & Kelembagaan yang Tangguh)**.

---

## 👥 Identitas Proyek & Tim Pengembang
* **Nama Proyek:** SEVASTARA
* **Filosofi Nama:**
  * **Seva** = Pelayanan, Kepedulian, Pengabdian Tulus
  * **Tara** = Bintang, Pelindung, Cahaya Penuntun
* **Tautan Saluran WhatsApp Resmi:** [Ikuti ꜱᴇᴠᴀꜱᴛᴏʀɪᴇꜱ di WhatsApp](https://whatsapp.com/channel/0029VbDZiAQ9cDDear52fn2y)

### Keanggotaan Tim:
* **Ketua Tim:** Radithya Harssya Arkananta ([@radityahrssya](https://instagram.com/radityahrssya))
* **Anggota:**
  1. Sahel Azhaire Arkey ([@wav2elth](https://instagram.com/wav2elth)) - Humas & Konten
  2. Kayyisah Nacita Suryaman ([@kyshnacita](https://instagram.com/kyshnacita)) - Riset Psikologi & Konseling
  3. Rafqa Abyan Al Ghifari ([@rafqa_abyanalghifari](https://instagram.com/rafqa_abyanalghifari)) - Web Developer
  4. Mirza Azora Tama ([@mirjajora](https://instagram.com/mirjajora)) - UI/UX Designer

---

## 📂 Struktur Folder Proyek
Berikut adalah struktur folder dari aplikasi SEVASTARA:

```text
sevastara/
├── C:\Users\Kunowo1095\Desktop\ (Shortcut dapat dibuat di sini)
├── public/                 # Aset statis publik
├── src/                    # Source code React (Frontend)
│   ├── assets/             # Aset gambar & ilustrasi
│   ├── components/         # Komponen UI utama per halaman
│   │   ├── AdminPanel.jsx  # Kelola tanya-jawab, forum, webinar, & reset
│   │   ├── Beranda.jsx     # Landing page, filosofi nama, & CTA
│   │   ├── Edukasi.jsx     # Artikel kenakalan remaja & pergaulan bebas
│   │   ├── Footer.jsx      # Footer, peta situs, & link WA Channel
│   │   ├── Forum.jsx       # Forum curhat anonim & sistem komentar
│   │   ├── Navbar.jsx      # Navigation bar & Indikator Database Status
│   │   ├── Solusi.jsx      # Panduan asertif & info wadah hobi positif
│   │   ├── Tentang.jsx     # Visi, misi, arti logo, & profil tim + IG
│   │   └── Webinar.jsx     # Jadwal seminar & sistem pendaftaran RSVP
│   ├── services/
│   │   └── database.js     # Layanan Dual-Mode (Firebase Firestore & LocalStorage)
│   ├── App.css             # Desain UI/UX & media query responsif
│   ├── App.jsx             # Master layout & sinkronisasi Hash Router
│   ├── firebase.js         # Inisialisasi Firebase & detektor offline-mode
│   ├── index.css           # CSS Reset & Custom property design tokens
│   └── main.jsx            # Entry point React
├── daemon.js               # Daemon Process Server Control (Port 4999)
├── daemon-ui.html          # UI Dashboard Server Control
├── server.js               # Express-like Static Web Server (Port 5000)
├── start-daemon.bat        # Command launcher daemon
├── start-silent.vbs        # VBScript peluncur daemon latar belakang (tanpa CMD hitam)
├── SEVASTARA-Server-Controller.bat # Master controller (Start server & browser popup)
├── package.json            # Daftar dependensi npm
└── README.md               # Panduan dokumentasi proyek (File Ini)
```

---

## ⚡ Fitur Unggulan Proyek
1. **Dual-Mode Database Layer:** Otomatis mendeteksi jika Firebase belum dikonfigurasi. Jika kosong, sistem beralih ke **Mode Demo Lokal (LocalStorage)** dengan preloaded data curhatan, Q&A, dan webinar Kak Seto sehingga proyek 100% langsung dapat dipresentasikan secara offline.
2. **Backdrop Glassmorphic UI:** Tampilan professional dengan sentuhan transparan modern, transisi hover halus, dan responsif dari HP hingga Laptop.
3. **Penyimpanan Anonim Aman:** Sistem forum dan tanya jawab dirancang agar tidak menyita data pribadi pengguna demi keamanan psikologis remaja.
4. **Daemon Local Server Controller:** Tersedia dashboard control panel lokal untuk menyalakan/mematikan server website secara manual melalui web browser.

---

## 🛠️ Instruksi Setup Langkah demi Langkah

### 1. Prasyarat Instalasi
Pastikan laptop Anda sudah terinstal **Node.js** (Rekomendasi versi LTS 18 atau 20 ke atas).

### 2. Jalankan Projek di Folder Kerja
Buka aplikasi Terminal / PowerShell, masuk ke folder `C:\Users\Kunowo1095\sevastara` dan jalankan perintah:

```bash
# 1. Jalankan server pembangunan lokal (Development Mode)
npm run dev
```
Setelah berjalan, Anda dapat membuka `http://localhost:5173` di browser.

### 3. Build untuk Produksi
Jika ingin menggunakan mode produksi local server, build proyek terlebih dahulu:
```bash
npm run build
```
Perintah ini akan membuat folder `dist` yang berisi file statis terkompresi.

---

## 📡 Menghubungkan ke Database Firebase Cloud
Bila Anda ingin memindahkan database dari LocalStorage ke awan (Firebase Cloud), ikuti langkah berikut:

1. Buka [Firebase Console](https://console.firebase.google.com/).
2. Buat proyek baru bernama **SEVASTARA** (atau nama pilihan Anda).
3. Di dashboard proyek, tambahkan aplikasi **Web**, salin kode konfigurasi SDK Firebase.
4. Buka file `src/firebase.js` di editor kode Anda.
5. Ganti nilai pada variabel `firebaseConfig` dengan kredensial yang Anda salin. Contoh:
   ```javascript
   const firebaseConfig = {
     apiKey: "AIzaSyDxxxxxxxxxxxxxxxxxxxx",
     authDomain: "sevastara-xxxxx.firebaseapp.com",
     projectId: "sevastara-xxxxx",
     storageBucket: "sevastara-xxxxx.appspot.com",
     messagingSenderId: "1234567890",
     appId: "1:1234567890:web:abcdef123456"
   };
   ```
6. Aktifkan layanan berikut di Firebase Console Anda:
   * **Firestore Database:** Buat database dalam mode pengujian (Test Mode) agar rules memperbolehkan tulis/baca untuk demo awal.
   * **Authentication:** Aktifkan metode login **Email/Password**. Daftarkan satu akun admin (misalnya `admin@sevastara.org` dan password `sevastara2026`) untuk login Panel Admin.
7. Jalankan perintah `npm run build` kembali untuk mengemas ulang konfigurasi baru.
8. Status website di header otomatis berubah menjadi **Firebase Connected**.

---

## 💻 Instruksi Menjalankan Server Lokal & Start/Stop Shortcut

Kami telah menyediakan sistem server monitor yang stabil dan mudah dikontrol untuk presentasi offline.

### Cara Menggunakan Desktop Shortcut (Manual Start/Stop)
1. Buka folder `C:\Users\Kunowo1095\sevastara\`.
2. Klik kanan file `SEVASTARA-Server-Controller.bat`, lalu pilih **Send to** -> **Desktop (create shortcut)**.
3. Di Desktop Anda, klik kanan shortcut baru tersebut, ganti nama menjadi **SEVASTARA Server Controller**.
4. Double-click shortcut di Desktop tersebut. Jendela command prompt kecil akan muncul sebentar lalu hilang, dan browser Anda akan otomatis membuka halaman **http://localhost:4999** (Panel Kontrol).
5. Pada Panel Kontrol, klik:
   * 🟢 **Nyalakan Server:** Untuk memicu `server.js` meng-host website. Status akan berubah menjadi **RUNNING** dan memunculkan PID server.
   * 🛜 **Buka Website:** Membuka website SEVASTARA utama di `http://localhost:5000`.
   * 🖥️ **Output Konsol (Live Logs):** Anda dapat melihat aktivitas client secara real-time.
   * 🔴 **Matikan Server:** Untuk menonaktifkan website secara aman. Status berubah menjadi **STOPPED**.

---

## ⏰ Konfigurasi Auto-Start Server saat Laptop Dinyalakan

Untuk membuat server pendukung SEVASTARA otomatis menyala di latar belakang saat laptop dihidupkan (tanpa membuka CMD manual):

### Metode A: Menggunakan Windows Startup Folder (Termudah & Stabil)
1. Tekan tombol `Win + R` pada keyboard Anda untuk memicu dialog Run.
2. Ketik perintah: `shell:startup` lalu tekan Enter. Ini akan membuka folder Startup Windows.
3. Buka folder proyek `C:\Users\Kunowo1095\sevastara\`.
4. Klik kanan file `start-silent.vbs`, pilih **Copy**.
5. Masuk ke folder Startup Windows yang baru terbuka, klik kanan -> **Paste Shortcut** (Tempel Pintasan).
6. Selesai! Sekarang, setiap kali laptop Anda dihidupkan dan masuk ke Windows, daemon monitor akan berjalan otomatis di latar belakang secara hening. Website Anda di `http://localhost:5000` dan panel kontrol di `http://localhost:4999` akan langsung siap diakses kapan saja.

---

## 🚀 Panduan Deploy Online (Hosting Awan)
Jika tim SEVASTARA ingin mempublikasikan website agar bisa diakses oleh seluruh remaja di Indonesia secara online:

### Opsi 1: Firebase Hosting (Sangat Direkomendasikan)
1. Instal CLI Firebase secara global:
   ```bash
   npm install -g firebase-tools
   ```
2. Login ke akun Google Anda:
   ```bash
   firebase login
   ```
3. Inisialisasi Firebase di folder proyek:
   ```bash
   firebase init
   ```
   * Pilih **Hosting: Configure files for Firebase Hosting...**
   * Pilih proyek Firebase SEVASTARA yang sudah Anda buat sebelumnya.
   * Isi direktori publik: `dist`
   * Konfigurasi sebagai single-page app (SPA): `Yes`
   * Overwrite index.html: `No`
4. Deploy aplikasi:
   ```bash
   firebase deploy --only hosting
   ```
5. Firebase akan memberikan URL publik gratis (contoh: `https://sevastara.web.app`).

### Opsi 2: Vercel / Netlify (Gratis & Tercepat)
1. Hubungkan folder proyek SEVASTARA Anda ke repositori GitHub.
2. Daftarkan akun di [Vercel](https://vercel.com/) atau [Netlify](https://www.netlify.com/).
3. Impor repositori GitHub SEVASTARA Anda.
4. Tentukan konfigurasi build:
   * Build Command: `npm run build`
   * Output Directory: `dist`
5. Klik **Deploy**. Website Anda akan langsung online dengan domain HTTPS gratis!
