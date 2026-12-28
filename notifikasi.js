// Ditaruh di root repo publik. Ubah teks di antara tanda kutip, lalu commit.
// Versi terpasang DI BAWAH update.versi  -> tampil "update"
// Versi terpasang sama atau lebih tinggi -> tampil "umum"
// "aktif": false menyembunyikan bagian itu. Link harus diawali https://
{
  // 1. INFO UPDATE
  "update": {
    "aktif": true,
    "judul": "UPDATE BARU",
    "versi": "0.2.0",
    "changelog": [
      "Perbaikan kinerja & stabilitas",
      "Perbaikan bug pada audio & grafis"
    ],
    "tombol": "UNDUH",
    "tautan": ""
  },

  // 2. INFO UMUM
  "umum": {
    "aktif": true,
    "judul": "INFO",
    "isi": [
      "Selamat bermain!",
      "Gabung Telegram untuk kabar terbaru"
    ],
    "tombol": "BUKA",
    "tautan": ""
  },

  // 3. LINK TOMBOL BAWAH
  "link": {
    "github": "https://github.com/PrdnID",
    "telegram": "",
    "support": "https://sociabuzz.com/prdnid"
  }
}
