# Website SMK Negeri 5 Kota Bekasi

Website resmi SMK Negeri 5 Kota Bekasi yang modern, ramah pelajar, dan responsif.

## 📁 Struktur Folder

```
export/
├── index.html          # File HTML utama
├── styles.css          # File CSS untuk styling
├── script.js           # File JavaScript untuk interaktivitas
├── assets/            # Folder untuk aset (gambar, logo, dll)
│   └── logo.png       # Logo sekolah
└── README.md          # Dokumentasi
```

## 🚀 Cara Menggunakan

1. **Download semua file** dari folder `export/`
2. **Buat folder `assets`** di dalam folder yang sama dengan file HTML
3. **Simpan logo sekolah** dengan nama `logo.png` di dalam folder `assets/`
4. **Buka file `index.html`** di browser

## 📝 Panduan Logo

Logo sekolah yang digunakan adalah logo SMK Negeri 5 Kota Bekasi dengan labu kimia merah.

**Cara menambahkan logo:**
1. Simpan file logo dengan nama `logo.png`
2. Letakkan di folder `assets/logo.png`
3. Logo akan muncul di:
   - Navigation bar (pojok kiri atas)
   - Hero section (tengah dengan animasi)
   - Footer (bagian bawah)

**Jika logo tidak muncul:**
- Pastikan nama file adalah `logo.png` (huruf kecil)
- Pastikan logo ada di folder `assets/`
- Path logo di kode: `assets/logo.png`

## ✨ Fitur Website

### 1. **Hero Section**
- Animasi background dengan blob effects
- Logo sekolah dengan animasi floating
- Tombol navigasi interaktif
- Scroll indicator

### 2. **Section Tentang**
- Visi dan Misi sekolah
- 4 nilai unggulan dengan ikon
- Desain card yang modern

### 3. **Section Jurusan**
- 4 Program Keahlian:
  - Kimia Analisis (KA)
  - Perbankan dan Keuangan Mikro (PKM/LPB)
  - Rekayasa Perangkat Lunak (RPL/PPLG)
  - Teknik Elektronika Industri (TEI)
- Deskripsi lengkap setiap jurusan
- Kompetensi yang dipelajari
- Prospek karir

### 4. **Section Guru**
- Profil 6 guru dengan foto
- Spesialisasi dan kontak email
- Pencapaian dan sertifikasi

### 5. **Section Galeri**
- Slideshow otomatis dengan 6 gambar
- Dapat dijeda dengan hover
- Grid galeri dengan hover effect
- Kategori kegiatan

### 6. **Footer**
- Informasi kontak lengkap
- Link media sosial
- Jam operasional

## 🎨 Animasi CSS

Semua animasi dibuat dengan CSS murni tanpa library tambahan:
- **Blob animations** - Background hero yang bergerak
- **Fade-in effects** - Teks muncul bertahap
- **Floating animations** - Logo melayang
- **Slideshow** - Transisi gambar otomatis
- **Hover effects** - Interaksi saat kursor di atas elemen

## 📱 Responsif

Website ini responsif dan optimal di:
- 📱 Mobile (320px - 767px)
- 📱 Tablet (768px - 1023px)
- 💻 Desktop (1024px+)

## 🎯 Navigasi

- **Smooth scrolling** - Navigasi halus antar section
- **Active state** - Highlight menu aktif saat scroll
- **Mobile menu** - Menu burger untuk tampilan mobile
- **Fixed navbar** - Navigation bar tetap di atas saat scroll

## 🛠️ Kustomisasi

### Mengubah Warna
Edit file `styles.css` pada bagian `:root`:
```css
:root {
    --blue-600: #2563eb;    /* Warna utama */
    --indigo-600: #4f46e5;  /* Warna sekunder */
    /* dan lain-lain */
}
```

### Mengubah Konten
Edit file `script.js` untuk mengubah:
- Data guru (`teachers` array)
- Data galeri (`galleryItems` array)

Edit file `index.html` untuk mengubah:
- Teks statis
- Informasi kontak
- Visi misi

### Menambah Gambar Galeri
Tambahkan item baru di `script.js`:
```javascript
const galleryItems = [
    // ... item yang ada
    {
        title: 'Judul Baru',
        description: 'Deskripsi kegiatan',
        image: 'URL_GAMBAR',
        category: 'Kategori'
    }
];
```

## 📧 Kontak

Untuk pertanyaan atau bantuan, hubungi:
- Email: info@smkn5bekasi.sch.id
- Telepon: (021) 1234-5678

## 📄 Lisensi

© 2024 SMK Negeri 5 Kota Bekasi. Hak Cipta Dilindungi.
