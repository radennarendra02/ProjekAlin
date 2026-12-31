// urusan tampilan: menu, kotak input, dan hasil
const el = id => document.getElementById(id);

const FITUR = {
  reduksi: {
    judul: "Reduksi matriks", ket: "Ubah matriks ke MEBT dengan Gauss-Jordan.", hitung: hasilReduksi,
    contoh: ["0 2 4 2", "1 1/2 3 4", "2 1 0,5 1"]
  },
  determinan: {
    judul: "Determinan", ket: "Dibuat segitiga atas, lalu diagonalnya dikalikan.", hitung: hasilDeterminan,
    contoh: ["0 2 1", "1 1 0", "3 0 1/2"]
  },
  invers: {
    judul: "Invers matriks", ket: "Reduksi matriks gabungan [A | I].", hitung: hasilInvers,
    contoh: ["2 1 1", "1 3 2", "1 0 0"]
  },
  spl: {
    judul: "Sistem persamaan linear", ket: "Kolom paling kanan untuk konstanta.", hitung: hasilSPL,
    contoh: ["1 1 1 6", "0 2 5 -4", "2 5 -1 27"]
  }
};

let aktif = "beranda";
const persegi = () => aktif === "determinan" || aktif === "invers";

function buka() {
  const tujuan = location.hash.slice(1);
  aktif = FITUR[tujuan] || tujuan === "tentang" ? tujuan : "beranda";
  el("beranda").hidden = aktif !== "beranda";
  el("tentang").hidden = aktif !== "tentang";
  el("lembar").hidden = !FITUR[aktif];
  document.querySelectorAll("nav a").forEach(a => a.classList.toggle("aktif", a.hash === "#" + aktif));
  document.querySelector("nav").classList.remove("terbuka");
  if (!FITUR[aktif]) return;

  el("judul").textContent = FITUR[aktif].judul;
  el("penjelasan").textContent = FITUR[aktif].ket;
  el("ukuran").innerHTML = persegi() ? pilihan("baris", "Ordo", 8)
    : aktif === "spl" ? pilihan("baris", "Persamaan", 4) + pilihan("kolom", "Variabel", 5)
    : pilihan("baris", "Baris", 8) + pilihan("kolom", "Kolom", 8);
  el("area-input").innerHTML = "";
  hapus();
  buatKotak();
}

function pilihan(id, label, maks) {
  let opsi = "";
  for (let i = 1; i <= maks; i++) opsi += `<option${i === 3 ? " selected" : ""}>${i}</option>`;
  return `<label>${label} <select id="${id}">${opsi}</select></label>`;
}

function isiKotak() {
  return [...document.querySelectorAll("#area-input tr.data")]
    .map(tr => [...tr.querySelectorAll("input")].map(x => x.value));
}

// isi lama dipertahankan waktu ukuran diganti
function buatKotak(isi = isiKotak()) {
  const spl = aktif === "spl";
  const baris = +el("baris").value;
  const kolom = persegi() ? baris : +el("kolom").value + (spl ? 1 : 0);
  let html = '<table class="matriks">';

  if (spl) {
    html += "<tr>";
    for (let j = 1; j < kolom; j++) html += `<td>x${j}</td>`;
    html += "<td>konstanta</td></tr>";
  }

  for (let i = 0; i < baris; i++) {
    const lama = isi[i] || [];
    html += '<tr class="data">';
    for (let j = 0; j < kolom; j++) {
      const konstanta = spl && j === kolom - 1;
      let nilai = lama[j];
      if (spl) nilai = konstanta ? lama.at(-1) : j < lama.length - 1 ? lama[j] : "";
      nilai = (nilai || "").replace(/"/g, "&quot;");
      html += `<td class="${konstanta ? "pemisah" : ""}"><input value="${nilai}" aria-label="baris ${i + 1} kolom ${j + 1}"></td>`;
    }
    html += "</tr>";
  }
  el("area-input").innerHTML = html + "</table>";
}

function bacaMatriks() {
  return [...document.querySelectorAll("#area-input tr.data")].map((tr, i) =>
    [...tr.querySelectorAll("input")].map((kotak, j) => {
      try {
        kotak.classList.remove("salah");
        return baca(kotak.value);
      } catch (e) {
        kotak.classList.add("salah");
        throw new Error(`Baris ${i + 1} kolom ${j + 1}: ${e.message}`);
      }
    }));
}

const angka = p => el("bentuk").value === "Desimal" ? desimal(p) : tulis(p);

function gambar(m, garis) {
  const isi = m.map(baris => "<tr>" + baris.map((x, j) =>
    `<td class="${j === garis ? "pemisah" : ""}">${angka(x)}</td>`).join("") + "</tr>").join("");
  return `<div class="gulir"><table class="matriks">${isi}</table></div>`;
}

function tampilkan() {
  try {
    const { html, langkah, awal, garis } = FITUR[aktif].hitung(bacaMatriks());
    el("area-hasil").innerHTML = `<div class="hasil-akhir"><h2>Hasil akhir</h2>${html}</div>`;

    const daftar = langkah.map(l => `<details>
      <summary>${l.nomor}. ${l.jenis}: ${l.ket}</summary>
      <div class="sebelum-sesudah">
        <div>Sebelum ${gambar(l.sebelum, garis)}</div>
        <div>Sesudah ${gambar(l.sesudah, garis)}</div>
      </div>
    </details>`).join("");
    el("area-langkah").innerHTML = `<h2>Langkah penyelesaian</h2><p>Matriks awal</p>${gambar(awal, garis)}
      ${daftar || "<p>Tidak perlu operasi baris.</p>"}`;
  } catch (e) {
    hapus();
    el("area-hasil").innerHTML = `<p class="galat"></p>`;
    el("area-hasil").firstChild.textContent = e.message;
  }
}

function hapus() {
  el("area-hasil").innerHTML = "";
  el("area-langkah").innerHTML = "";
}

el("hitung").onclick = tampilkan;
el("contoh").onclick = () => {
  const data = FITUR[aktif].contoh.map(s => s.split(" "));
  el("baris").value = data.length;
  if (!persegi()) el("kolom").value = data[0].length - (aktif === "spl" ? 1 : 0);
  buatKotak(data);
  hapus();
};
el("kosongkan").onclick = () => {
  document.querySelectorAll("#area-input input").forEach(x => {
    x.value = "";
    x.classList.remove("salah");
  });
  hapus();
};
el("ukuran").onchange = () => { buatKotak(); hapus(); };
el("area-input").oninput = hapus;
el("bentuk").onchange = () => el("area-hasil").innerHTML && tampilkan();
el("tombol-menu").onclick = () => document.querySelector("nav").classList.toggle("terbuka");
window.onhashchange = buka;
buka();
