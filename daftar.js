// Daftar paket. Menambah paket: buat folder paket/02 (isi soal.js + img), lalu tambah satu baris.
// aktif: false = kartu abu-abu "Segera hadir".
window.PAKET = [
  {id:"01", judul:"Try Out SKD 1", soal:110, menit:100, aktif:true},
  {id:"02", judul:"Try Out SKD 2", soal:110, menit:100, aktif:false},
  {id:"03", judul:"Try Out SKD 3", soal:110, menit:100, aktif:false}
];

// Latihan per kategori. Soal diambil dari folder paket yang dipilih. Ubah menit sesuka Anda.
window.LATIHAN = [
  {kat:"TWK", judul:"Latihan TWK", paket:"01", soal:30, menit:25},
  {kat:"TIU", judul:"Latihan TIU", paket:"01", soal:35, menit:35},
  {kat:"TKP", judul:"Latihan TKP", paket:"01", soal:45, menit:35}
];
