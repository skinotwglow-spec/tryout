Last Made: On Denny Mitex accound

# Panduan Try Out SKD CPNS

## 1. Gambaran Umum

Aplikasi ini adalah web statis untuk simulasi CAT SKD (TWK, TIU, TKP). Tidak perlu server atau database. Cukup buka `index.html` di browser, atau unggah seluruh folder ke hosting.

Ada dua mode:

| Mode | Sumber soal | Urutan | Waktu |
|---|---|---|---|
| Try Out Lengkap | `paket/<id>/` saja | Sesuai isi file | 100 menit |
| Latihan per Kategori | Semua folder di `sumber` | Acak | Sesuai `menit` di `daftar.js` |

## 2. Struktur Folder

```
project/
├── index.html          ← daftar try out dan latihan
├── ujian.html          ← pengerjaan, penilaian, pembahasan
├── daftar.js           ← konfigurasi paket, latihan, dan tipe TIU
├── kustom.js           ← kartu Latihan TIU Kustom
├── paket/
│   ├── 01/
│   │   ├── soal.js
│   │   └── img/
│   ├── 02/
│   └── 03/
└── bank/               ← soal tambahan untuk latihan
    ├── twk/  (soal.js, img/)
    ├── tiu/  (soal.js, img/)
    └── tkp/  (soal.js, img/)
```

Nama file dan folder di hosting umumnya membedakan huruf besar dan kecil. `img/Soal1.PNG` tidak sama dengan `img/soal1.png`. Gunakan huruf kecil semua.

## 3. Format `soal.js`

Setiap `soal.js` berisi satu daftar:

```js
window.BANK_SOAL = [
  {
    no: 1,
    kat: "TWK",
    soal: "Teks pertanyaan...",
    opsi: {A:"...", B:"...", C:"...", D:"...", E:"..."},
    kunci: "B",
    pembahasan: "Penjelasan jawaban..."
  },
  {
    no: 31,
    kat: "TIU",
    soal: "Perhatikan gambar berikut.",
    gambar: "img/soal31.png",
    opsi: {A:"...", B:"...", C:"...", D:"...", E:"..."},
    kunci: "D"
  },
  {
    no: 66,
    kat: "TKP",
    soal: "Teks situasi...",
    opsi: {A:"...", B:"...", C:"...", D:"...", E:"..."},
    bobot: {A:3, B:5, C:1, D:4, E:2}
  }
];
```

| Properti | Wajib | Keterangan |
|---|---|---|
| `no` | Ya, untuk try out lengkap | Di mode latihan, nomor dibuat otomatis |
| `kat` | Ya | `"TWK"`, `"TIU"`, atau `"TKP"` (huruf besar) |
| `soal` | Ya | Harus berupa teks |
| `opsi` | Ya | Kunci `A` sampai `E` |
| `kunci` | Ya, untuk TWK dan TIU | Satu huruf besar |
| `bobot` | Ya, untuk TKP | Nilai 1 sampai 5 untuk tiap opsi |
| `gambar` | Tidak | Jalur relatif terhadap folder `soal.js` |
| `tipe` | Tidak | Khusus TIU, untuk latihan kustom (lihat bagian 11) |
| `pembahasan` | Tidak | Tampil di tab Pembahasan |

### Aturan penulisan

- Pisahkan antarsoal dengan koma.
- Tanda kutip di dalam teks harus di-escape: `"Arti kata \"adil\" adalah..."`.
- Untuk baris baru, gunakan `\n`: `"Semua A adalah B.\nSemua B adalah C."`.
- Tag HTML seperti `<b>` atau `<sup>` akan tampil sebagai teks biasa. Untuk pangkat, pakai karakter seperti `x²`.
- Gambar hanya didukung pada pertanyaan, tidak pada pilihan jawaban.
- Teks soal yang diawali `[Soal nomor` dianggap masih kosong dan memunculkan peringatan.

## 4. Menambah Bank Soal

Soal lama tidak perlu ditimpa.

### Cara A: tambahkan ke file yang ada

Buka `bank/tiu/soal.js`, lalu sisipkan soal baru sebelum `];`. Beri koma setelah soal sebelumnya.

### Cara B: buat folder baru (contoh `bank/tiu02`)

**1. Siapkan folder dan file**

```
bank/
├── tiu/            ← tetap, tidak diubah
└── tiu02/
    ├── soal.js
    └── img/        ← hanya jika ada soal bergambar
```

**2. Isi `bank/tiu02/soal.js`**

```js
window.BANK_SOAL = [
  { kat:"TIU", tipe:"aritmatika", soal:"25% dari 240 adalah...",
    opsi:{A:"40",B:"50",C:"60",D:"70",E:"80"}, kunci:"C", pembahasan:"1/4 × 240 = 60" },
  { kat:"TIU", tipe:"figural", soal:"Perhatikan gambar berikut.", gambar:"img/soal-001.png",
    opsi:{A:"Gambar A",B:"Gambar B",C:"Gambar C",D:"Gambar D",E:"Gambar E"}, kunci:"A" }
];
```

Jalur `gambar` dihitung dari folder `tiu02`, jadi cukup tulis `img/soal-001.png`. Properti `no` tidak wajib.

**3. Daftarkan di `daftar.js`**

Cari baris Latihan TIU, lalu tambahkan `"bank/tiu02"` pada `sumber`:

```js
{kat:"TIU", judul:"Latihan TIU", paket:"01", sumber:["paket/01","bank/tiu","bank/tiu02"], soal:35, menit:35},
```

Tanpa langkah ini, soal baru tidak akan terbaca. Latihan TIU dan Latihan TIU Kustom sama-sama memakai daftar `sumber` ini.

**4. Unggah ke GitHub**

1. Klik **Add file → Create new file**.
2. Ketik nama `bank/tiu02/soal.js`. Folder akan dibuat otomatis.
3. Tempel isi soal, lalu klik **Commit changes**.
4. Untuk gambar, buat dulu satu file di dalam `bank/tiu02/img/`, atau seret folder `tiu02` dari komputer lewat **Upload files** saat berada di folder `bank`.
5. Unggah juga `daftar.js` yang sudah diubah.

**5. Periksa**

Setelah GitHub Pages diperbarui, jumlah soal per tipe di kartu kustom akan bertambah. Jika tidak bertambah, periksa nama folder (`tiu02` berbeda dengan `tiu2`), koma antarsoal, dan baris `sumber`.

Untuk tambahan berikutnya, ulangi dengan `tiu03`, dan seterusnya.

### Soal kembar

Soal dengan teks, opsi (termasuk urutannya), dan jalur gambar yang sama hanya dihitung sekali. Jika hanya satu salinan yang punya `tipe`, tipe itu yang dipakai. Soal bergambar yang disalin ke folder lain dianggap berbeda karena jalur gambarnya berbeda.

## 5. Menambah Paket Try Out

1. Buat folder `paket/02/` berisi `soal.js` (dan `img/`).
2. Isi 110 soal dengan susunan berikut:

| Nomor | Kategori | Jumlah | Nilai maksimal |
|---|---|---|---|
| 1–30 | TWK | 30 | 150 |
| 31–65 | TIU | 35 | 175 |
| 66–110 | TKP | 45 | 225 |

3. Di `daftar.js`, ubah `aktif` menjadi `true`:

```js
{id:"02", judul:"Try Out SKD 2", soal:110, menit:100, aktif:true},
```

Untuk paket keempat dan seterusnya, tambahkan baris baru. `id` hanya boleh berisi huruf, angka, dan tanda `-`.

**Catatan:**

- `soal` dan `menit` pada `PAKET` hanya untuk tampilan di halaman daftar. Waktu try out lengkap ditetapkan 100 menit di `ujian.html` (baris `const DURASI`).
- Latihan per kategori masih mengambil dari `paket/01`. Agar soal paket 02 ikut masuk, tambahkan `"paket/02"` ke `sumber`.

## 6. Pengaturan Latihan

```js
{kat:"TWK", judul:"Latihan TWK", paket:"01", sumber:["paket/01","bank/twk"], soal:30, menit:25}
```

| Properti | Fungsi |
|---|---|
| `kat` | Kategori soal yang diambil |
| `judul` | Judul kartu |
| `paket` | Bagian dari alamat latihan dan nama data tersimpan |
| `sumber` | Daftar folder asal soal |
| `soal` | Jumlah soal per sesi |
| `menit` | Lama pengerjaan |

Jika isi bank lebih sedikit dari `soal`, yang keluar hanya sebanyak yang tersedia, walaupun kartu tetap menampilkan angka di `daftar.js`.

Pengacakan mendahulukan soal yang belum pernah keluar. Bila kurang, sisanya diambil dari soal yang paling lama tidak muncul.

## 7. Penilaian

| Kategori | Benar | Salah atau kosong | Passing grade |
|---|---|---|---|
| TWK | 5 | 0 | 65 |
| TIU | 5 | 0 | 80 |
| TKP | Sesuai bobot (1–5) | Kosong = 0 | 166 |

Peserta dinyatakan lulus jika **setiap** kategori yang diujikan mencapai passing grade. Angka ini diatur di `const PG` pada `ujian.html`. Cocokkan dengan ketentuan resmi seleksi yang Anda tuju, karena bisa berubah.

## 8. Penyimpanan Data

Data disimpan di `localStorage` browser, sehingga tidak berpindah antarperangkat.

| Nama | Isi |
|---|---|
| `tryout-<id>` | Sesi berjalan atau hasil terakhir |
| `riwayat-<id>` | Jumlah pengerjaan |
| `pakai-<id>` | Riwayat soal latihan yang sudah keluar |

- Timer tetap berjalan walaupun halaman ditutup.
- Tombol **Ulangi** menghapus hasil terakhir.
- Hindari mengubah urutan soal paket saat ada sesi berjalan, karena jawaban disimpan berdasarkan posisi.
- Mengubah teks atau opsi soal latihan dapat membuat sesi atau hasil yang memuat soal itu tidak terbaca lagi.

## 9. Mengunggah ke Hosting

1. Uji dulu dengan membuka `index.html` di komputer.
2. Unggah semua file dan folder dengan struktur yang sama.
3. Buka situsnya, lalu coba setiap latihan dan paket aktif.
4. Jika perubahan belum terlihat, muat ulang paksa dengan `Ctrl + F5`.

Kunci jawaban berada di `soal.js`, sehingga bisa dilihat oleh pengguna yang membuka file tersebut. Aplikasi ini cocok untuk latihan, bukan untuk ujian resmi.

## 10. Pemecahan Masalah

| Gejala | Kemungkinan penyebab |
|---|---|
| Jumlah soal 0 atau soal dari satu folder hilang | Salah ketik di `soal.js` (koma atau kutip) atau jalur folder salah |
| Semua kartu tidak muncul | Kesalahan penulisan di `daftar.js` |
| Gambar tidak tampil | Jalur atau huruf besar/kecil nama file tidak cocok |
| Jumlah soal kurang dari seharusnya | Ada soal kembar atau `kat` salah tulis |
| Halaman hasil kosong atau macet | Soal TKP belum memiliki `bobot` |
| Mode gelap hilang saat masuk ujian | Keterbatasan `ujian.html` saat ini: pilihan tema dari halaman daftar belum dibaca |

Untuk mencari kesalahan, tekan `F12` di browser dan lihat tab **Console**. Pesan di sana menunjukkan nama file dan nomor baris yang bermasalah.

## 11. Latihan TIU Kustom

Di halaman daftar, isi jumlah soal per tipe, atur waktu bila perlu (kosong = 1 menit per soal), lalu tekan **Mulai baru**.

Soal diambil dari folder pada `sumber` Latihan TIU. Tipe ditentukan oleh properti `tipe`:

```js
{ kat:"TIU", tipe:"aritmatika", soal:"12 x 15 = ...", opsi:{A:"150",B:"160",C:"170",D:"180",E:"190"}, kunci:"D" }
```

Nilai `tipe` yang dikenali: `aritmatika`, `deret`, `perbandingan`, `cerita`, `analogi`, `silogisme`, `analitis`, `figural`. Soal tanpa `tipe` masuk ke kelompok **Belum diberi tipe**. Daftar ini bisa diubah di `daftar.js` (`TIPE_TIU`).

Target nilai pada latihan kustom dihitung sebanding dengan passing grade TIU (80 dari 175). Ini hanya patokan latihan.

File baru yang perlu diunggah: `kustom.js`.

## 12. Pembagian Tipe Soal TIU

| Tipe | `paket/01` | Nomor | `bank/tiu` | Nomor | Total |
|---|---|---|---|---|---|
| `aritmatika` | 6 | 39–41, 49–51 | 3 | 38–40 | 9 |
| `deret` | 4 | 45–48 | 3 | 41–43 | 7 |
| `perbandingan` | 3 | 42–44 | 3 | 47–49 | 6 |
| `cerita` | 1 | 54 | 4 | 46, 53–55 | 5 |
| `analogi` | 0 | - | 6 | 31–35, 56 | 6 |
| `silogisme` | 3 | 36–38 | 2 | 36–37 | 5 |
| `analitis` | 7 | 31–35, 52–53 | 5 | 44–45, 50–52 | 12 |
| `figural` | 11 | 55–65 | 8 | 57–62, 64–65 | 19 |
| **Jumlah** | **35** | | **34** | | **69** |

Nomor di tabel adalah nomor `no` pada file masing-masing.

## 13. Catatan Perubahan

1. Menambahkan kartu **Latihan TIU Kustom** (`kustom.js`, serta perubahan pada `index.html`, `ujian.html`, dan `daftar.js`).
2. Memberi `tipe` pada 35 soal TIU di `paket/01` dan 34 soal di `bank/tiu`. Isi soal, kunci, dan pembahasan tidak diubah.
3. Soal kembar kini memakai `tipe` dari salinan yang sudah diberi tipe.

### Daftar unggah ke GitHub

| File | Lokasi di repositori |
|---|---|
| `index.html`, `ujian.html`, `daftar.js`, `kustom.js` | Folder utama |
| `soal.js` (110 soal) | `paket/01/` |
| `soal.js` (34 soal TIU) | `bank/tiu/` |

Kedua file soal bernama sama, jadi perhatikan folder tujuannya.

### Perlu dicek ulang

- `paket/01` nomor 45–47 dan 52–53: tipe diperkirakan dari pilihan jawaban karena gambarnya belum diperiksa.
- `paket/01` nomor 42–44 (kecukupan data) dimasukkan ke `perbandingan`.
- `bank/tiu` nomor 46: pilihan A dan D sama persis.
- `bank/tiu` nomor 65: hanya ada pilihan A–C.
- `bank/tiu` tidak memiliki nomor 63.
