"use strict";
{
  const cfg = (window.LATIHAN||[]).find(l=>l.kat==="TIU");
  const kotak = document.querySelector("#kustom");
  const KEY = "tryout-"+(cfg?cfg.paket:"01")+"-TIU-kustom";
  const pool = new Map();
  const muat = f => new Promise(ok=>{
    window.BANK_SOAL = [];
    const s = document.createElement("script");
    s.src = f+"/soal.js";
    s.onload = ()=>{ (window.BANK_SOAL||[]).filter(q=>q.kat==="TIU")
      .forEach(q=>pool.set(JSON.stringify([q.soal,q.opsi,q.gambar?f+"/"+q.gambar:""]), q)); ok(); };
    s.onerror = ok;
    document.body.appendChild(s);
  });
  const baca = k => { try{ return JSON.parse(localStorage.getItem(k)); }catch(e){ return null; } };
  (async()=>{
    if(!cfg){ kotak.textContent="Latihan TIU belum diatur di daftar.js."; return; }
    for(const f of cfg.sumber) await muat(f);
    const ada = {};
    pool.forEach(q=>{ const t=window.tipeDari(q); ada[t]=(ada[t]||0)+1; });
    const daftar = {...window.TIPE_TIU, ...(ada.lain?{lain:"Belum diberi tipe"}:{})};
    const lama = (baca("kustom-pilihan")||{}).jumlah||{};
    const s = baca(KEY), jalan = s && !s.selesai && s.akhir>Date.now();
    const url = "ujian.html?paket="+cfg.paket+"&kat=TIU&kustom=1";
    kotak.innerHTML = `<h3>Latihan TIU Kustom</h3><div class="info">`+
      Object.entries(daftar).map(([t,n])=>`<label class="baris"><span>${n} <small>(${ada[t]||0} soal)</small></span>
        <input type="number" inputmode="numeric" data-t="${t}" min="0" max="${ada[t]||0}" value="${Math.min(lama[t]||0, ada[t]||0)}" ${ada[t]?"":"disabled"}></label>`).join("")+
      `<label class="baris"><span>Waktu (menit)</span><input type="number" id="menit" min="1" placeholder="otomatis"></label></div>
      <div class="bawah"><span id="total"></span><span>${s?`<a href="${url}">${jalan?"Lanjutkan":"Lihat hasil"}</a> `:""}<button id="mulai" type="button">Mulai baru →</button></span></div>`;
    const isian = [...kotak.querySelectorAll("[data-t]")];
    const nilai = i => Math.max(0, Math.min(Math.floor(+i.value||0), +i.max));
    const total = () => isian.reduce((a,i)=>a+nilai(i),0);
    const hitung = () => { kotak.querySelector("#total").textContent="Total: "+total()+" soal"; kotak.querySelector("#mulai").disabled=!total(); };
    isian.forEach(i=>{ i.oninput=hitung; i.onchange=()=>{ i.value=nilai(i); hitung(); }; });
    kotak.querySelector("#mulai").onclick = ()=>{
      if(jalan && !confirm("Latihan kustom yang sedang berjalan akan dihapus. Lanjut?")) return;
      const jumlah = Object.fromEntries(isian.map(i=>[i.dataset.t, nilai(i)]));
      const menit = Math.floor(+kotak.querySelector("#menit").value) || total();
      try{
        localStorage.setItem("kustom-pilihan", JSON.stringify({jumlah, menit:Math.max(1,menit)}));
        localStorage.removeItem(KEY);
      }catch(e){ alert("Browser menolak menyimpan data."); return; }
      location.href = url;
    };
    hitung();
  })();
}
