/**
 * Konfigurasi situs.
 * apiBase   : kosongkan bila website dan server.py berada di alamat yang sama (cara standar, mis. localhost:8000).
 *             Bila website di GitHub Pages dan server.py di hosting lain, isi dengan alamat server, tanpa garis miring di akhir.
 * relayTopic: dipakai hanya bila tidak ada server. Pesan dibagikan ke semua pengunjung lewat relay publik ntfy.sh
 *             (pesan tersimpan sekitar 12 jam dan bisa dibaca siapa pun yang tahu nama topik ini).
 *             Kosongkan untuk mematikan relay.
 */
window.SILEK_CONFIG = {
  apiBase: "",
  relayTopic: "saran-ef3616e3f67844"
};
