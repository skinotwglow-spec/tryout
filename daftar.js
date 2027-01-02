// Daftar paket. Menambah paket: buat folder paket/02 (isi soal.js + img), lalu tambah satu baris.
// aktif: false = kartu abu-abu "Segera hadir".
window.PAKET = [
  {id:"01", judul:"Try Out SKD 1", soal:110, menit:100, aktif:true},
  {id:"02", judul:"Try Out SKD 2", soal:110, menit:100, aktif:false},
  {id:"03", judul:"Try Out SKD 3", soal:110, menit:100, aktif:false}
];

// Latihan per kategori. Soal digabung dari folder di "sumber" lalu diambil acak sebanyak "soal". Ubah menit sesuka Anda.
window.LATIHAN = [
  {kat:"TWK", judul:"Latihan TWK", paket:"01", sumber:["paket/01","bank/twk"], soal:30, menit:25},
  {kat:"TIU", judul:"Latihan TIU", paket:"01", sumber:["paket/01","bank/tiu"], soal:35, menit:35},
  {kat:"TKP", judul:"Latihan TKP", paket:"01", sumber:["paket/01","bank/tkp"], soal:45, menit:35}
];

// Tipe soal TIU untuk latihan kustom. Beri properti tipe:"..." pada soal di soal.js.
window.TIPE_TIU = {
  aritmatika:"Numerik: Aritmatika", deret:"Numerik: Deret angka", perbandingan:"Numerik: Perbandingan",
  cerita:"Numerik: Soal cerita", analogi:"Verbal: Analogi", silogisme:"Verbal: Silogisme",
  analitis:"Verbal: Analitis", figural:"Figural"
};
// Soal tanpa tipe (atau salah ketik) masuk ke kelompok "lain"
window.tipeDari = q => { const t=String(q.tipe||"").trim().toLowerCase(); return t in window.TIPE_TIU ? t : "lain"; };
