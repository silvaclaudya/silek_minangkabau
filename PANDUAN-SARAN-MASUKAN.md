# Panduan Saran & Masukan

## Menjalankan di komputer ini
1. Klik dua kali **Jalankan Website.bat** (membutuhkan Python 3).
2. Browser membuka `http://localhost:8000`.
3. Biarkan jendela hitam tetap terbuka selama website dipakai. Tutup jendela untuk menghentikan server.

Membuka `index.html` secara langsung tetap menampilkan website, tetapi masukan tidak bisa dikirim.

## Membaca masukan (admin)
1. Kata sandi dibuat otomatis saat server pertama kali dijalankan, tersimpan di `data/admin_password.txt`.
2. Klik tombol Saran & Masukan di kanan bawah, lalu **Masuk sebagai admin**.
3. Setelah masuk, tombol yang sama langsung membuka daftar masukan. Angka pada tombol menunjukkan masukan yang belum dibaca.
4. Pakai **Keluar admin** setelah selesai, terutama di komputer bersama.

Untuk mengganti kata sandi, ubah isi `data/admin_password.txt` (gunakan kata sandi yang panjang), lalu jalankan ulang server.
Sesi admin berlaku 8 jam dan berakhir bila server dimatikan.

## Tempat data
Semua masukan disimpan di `data/feedback.db` (SQLite). Cadangkan berkas ini secara berkala.

## Mencoba dari HP (Wi-Fi yang sama)
Jalankan `py -3 server.py --host 0.0.0.0`, lalu buka `http://ALAMAT-IP-KOMPUTER:8000` di HP.
Koneksi ini tidak terenkripsi, jadi jangan masuk sebagai admin di jaringan umum.

## Menayangkan di internet (belum dikonfigurasi)
Masukan hanya tersimpan bila `server.py` berjalan di hosting. Yang dibutuhkan:

- Hosting yang bisa menjalankan proses Python terus-menerus (misalnya VPS atau layanan aplikasi Python), dengan HTTPS di depannya (reverse proxy yang mengirim header `X-Forwarded-Proto: https`).
- Penyimpanan permanen untuk folder `data/` (atur lokasinya lewat variabel `SILEK_DATA_DIR`).
- Kata sandi admin lewat variabel `SILEK_ADMIN_PASSWORD`.
- Port dan alamat lewat variabel `PORT` dan `HOST=0.0.0.0`.
- Di belakang reverse proxy, batas jumlah kiriman dihitung untuk alamat proxy, sehingga berlaku bersama untuk semua pengunjung (5 kiriman per menit). Naikkan atau atur di proxy bila pengunjung banyak.

Hosting statis (GitHub Pages, Netlify tanpa fungsi server) tidak dapat menyimpan masukan.
**Jangan pernah mengunggah folder `data/` ke hosting statis**, karena isinya (masukan dan kata sandi) akan bisa diunduh siapa pun.
