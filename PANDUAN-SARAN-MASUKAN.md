# Panduan Saran & Masukan

Tidak ada login atau halaman admin. Siapa pun bisa mengirim masukan. Setiap pesan yang berhasil tersimpan di database langsung tampil sebagai kartu di atas tombol Saran & Masukan pada semua pengunjung yang sedang membuka website, tanpa memuat ulang halaman. Pesan yang gagal tersimpan tidak pernah ditampilkan.

## Menjalankan di komputer ini
1. Klik dua kali **Jalankan Website.bat** (membutuhkan Python 3).
2. Browser membuka `http://localhost:8000`.
3. Biarkan jendela hitam tetap terbuka selama website dipakai.

Membuka `index.html` langsung dari berkas tetap menampilkan website, tetapi masukan tidak bisa dikirim.

## Tanpa server (GitHub Pages): relay ntfy.sh
Bila `server.py` tidak aktif dan `relayTopic` di `js/config.js` terisi, pesan dibagikan lewat relay publik ntfy.sh. Semua pengunjung yang membuka website saling melihat pesan, tanpa server dan tanpa akun.
- Semua pesan terus berputar di atas tombol: melayang naik, memudar, lalu muncul lagi. Pesan baru langsung tampil dan menambah tumpukan.
- Pesan tersimpan di ntfy.sh sekitar 12 jam. Pesan yang lebih lama hilang dari putaran.
- Pesan di relay bersifat publik: siapa pun yang tahu nama topik bisa membaca dan mengirim ke topik itu. Pesan berisi tautan ditolak oleh website. Cocok untuk presentasi, bukan untuk data sensitif.
- Untuk mematikan, kosongkan `relayTopic`. Untuk memutus semua pesan lama, ganti nama topik.

## Cara kerja waktu nyata (dengan server.py)
Browser pengunjung membuka satu sambungan Server-Sent Events ke `/api/feedback/stream`. Server menyiarkan pesan baru hanya setelah pesan itu tersimpan di `data/feedback.db`. Bila sambungan putus, browser menyambung ulang otomatis dan menerima pesan yang terlewat (sampai 5 menit terakhir). Pesan yang memuat tautan tetap disimpan tetapi tidak disiarkan, untuk mencegah spam.

## Tempat data
Semua masukan disimpan di `data/feedback.db` (SQLite). Cadangkan berkas ini secara berkala. Folder `data/` tidak ikut ke GitHub.

## Menayangkan di internet agar semua pengunjung saling melihat pesan
GitHub Pages hanya hosting statis dan tidak bisa menjalankan `server.py`. Caranya:
1. Jalankan `server.py` di hosting Python (berkas `render.yaml` sudah disiapkan untuk Render.com: buat Web Service dari repository ini).
2. Atur variabel `SILEK_ALLOWED_ORIGINS=https://silvaclaudya.github.io` dan `SILEK_TRUST_PROXY=1`.
3. Isi `apiBase` di `js/config.js` dengan alamat server tersebut, lalu commit dan push.

Catatan: paket gratis sering tertidur bila sepi (kiriman pertama bisa lambat) dan disk-nya bisa terhapus saat deploy ulang. Untuk penyimpanan permanen, pasang disk persisten dan arahkan `SILEK_DATA_DIR` ke sana.
**Jangan mengunggah folder `data/` ke hosting statis.**

## Mencoba dari HP (Wi-Fi yang sama)
Jalankan `py -3 server.py --host 0.0.0.0`, lalu buka `http://ALAMAT-IP-KOMPUTER:8000` di HP.

