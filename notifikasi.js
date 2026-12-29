// Ditaruh di root repo publik. Ubah teks di antara tanda kutip, lalu commit.
// Versi terpasang DI BAWAH update.versi  -> tampil "update"
// Versi terpasang sama atau lebih tinggi -> tampil "umum"
// "aktif": false menyembunyikan bagian itu. Link harus diawali https://
{
  // 1. INFO UPDATE
  "update": {
    "aktif": true,
    "judul": "UPDATE BARU",
    "versi": "0.1.1",
    "changelog": [
      "Perbaikan Load Game tidak terbaca",
      "Perbaikan Audio dan Speed Cutscene"
      "Penambahan Log pengaturan baru"
    ],
    "tombol": "UNDUH",
    "tautan": "https://github.com/PrdnID/SM2-Android/releases/tag/0.1.1"
  },

  // 2. INFO UMUM
  "umum": {
    "aktif": true,
    "judul": "PRDN TEAM NEWS",
    "isi": [
      "Spiderman2 masih dalam tahap pengembangan",
      "MotoGP 14 Vita adalah proyek selanjutnya",
      "Jangan lupa untuk support terus Prdn Team.",
      "Selamat Bermain!!"
    ],
    "tombol": "BUKA",
    "tautan": ""
  },

  // 3. LINK TOMBOL BAWAH
  "link": {
    "github": "https://github.com/PrdnID",
    "telegram": "https://t.me/PrdnID",
    "support": "https://sociabuzz.com/prdnid"
  }
}
