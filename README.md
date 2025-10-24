# 📝 Aplikasi Catatan Pribadi

Aplikasi web React untuk mengelola catatan pribadi dengan fitur lengkap sesuai kriteria yang diminta.

## 🚀 Fitur Utama

### Kriteria Utama
- ✅ **Menampilkan Daftar Catatan**: Menampilkan daftar catatan dengan data awal menggunakan state component dan array map
- ✅ **Menambahkan Catatan**: Form controlled component untuk menambah catatan baru dengan struktur data yang sesuai
- ✅ **Menghapus Catatan**: Tombol hapus dengan konfirmasi dan conditional rendering untuk state kosong

### Kriteria Opsional
- ✅ **Fitur Pencarian**: Pencarian catatan berdasarkan kata kunci pada judul
- ✅ **Limit Karakter**: Pembatasan 50 karakter pada input judul dengan counter karakter tersisa
- ✅ **Fitur Arsip**: Mengarsipkan dan mengeluarkan catatan dari arsip dengan tampilan terpisah

## 🛠️ Teknologi yang Digunakan

- **React 18.2.0** - Library JavaScript untuk membangun UI
- **React DOM 18.2.0** - Untuk rendering React ke DOM
- **React Scripts 5.0.1** - Toolchain untuk development dan build

## 📦 Struktur Data Catatan

```javascript
{
  id: number | string,        // ID unik menggunakan timestamp
  title: string,              // Judul catatan (max 50 karakter)
  body: string,               // Isi catatan
  archived: boolean,          // Status arsip
  createdAt: string          // Tanggal pembuatan (ISO string)
}
```

## 🎨 Fitur UI/UX

- **Design Modern**: Gradient background dan card-based layout
- **Responsive**: Optimized untuk desktop dan mobile
- **Interactive**: Hover effects dan smooth transitions
- **User Friendly**: Clear visual feedback dan intuitive navigation
- **Accessibility**: Proper labels dan semantic HTML

## 🚀 Cara Menjalankan

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Jalankan Development Server**
   ```bash
   npm start
   ```

3. **Buka Browser**
   ```
   http://localhost:3000
   ```

## 📋 Cara Penggunaan

1. **Menambah Catatan**: Isi form di bagian "Tambah Catatan Baru" dan klik "Simpan Catatan"
2. **Mencari Catatan**: Gunakan kolom pencarian untuk mencari berdasarkan judul
3. **Mengarsipkan**: Klik tombol "Arsipkan" pada catatan yang ingin diarsipkan
4. **Menghapus**: Klik tombol "Hapus" dan konfirmasi penghapusan
5. **Mengelola Arsip**: Catatan terarsip ditampilkan di bagian terpisah dengan opsi untuk dikeluarkan

## 🔧 Build untuk Production

```bash
npm run build
```

File build akan tersedia di folder `build/` dan siap untuk di-deploy.

## 📝 Catatan Penting

- Data catatan disimpan di memori browser (akan hilang saat refresh)
- ID catatan menggunakan timestamp untuk memastikan keunikan
- Validasi input untuk mencegah catatan kosong
- Responsive design untuk berbagai ukuran layar
