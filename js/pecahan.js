// pecahan disimpan sebagai {atas, bawah} pakai BigInt, jadi tidak ada pembulatan
function fpb(a, b) {
  while (b !== 0n) [a, b] = [b, a % b];
  return a < 0n ? -a : a;
}

function pecahan(atas, bawah = 1n) {
  if (bawah === 0n) throw new Error("Tidak bisa dibagi nol.");
  if (bawah < 0n) [atas, bawah] = [-atas, -bawah];
  const f = fpb(atas, bawah);
  return { atas: atas / f, bawah: bawah / f };
}

const tambah = (x, y) => pecahan(x.atas * y.bawah + y.atas * x.bawah, x.bawah * y.bawah);
const kurang = (x, y) => pecahan(x.atas * y.bawah - y.atas * x.bawah, x.bawah * y.bawah);
const kali = (x, y) => pecahan(x.atas * y.atas, x.bawah * y.bawah);
const bagi = (x, y) => pecahan(x.atas * y.bawah, x.bawah * y.atas);
const tulis = p => p.bawah === 1n ? `${p.atas}` : `${p.atas}/${p.bawah}`;
const desimal = p => String(Number((Number(p.atas) / Number(p.bawah)).toPrecision(8)));

// menerima "3", "-0,5", "2.25", atau "3/4"
function baca(teks) {
  const bersih = teks.trim().replace(/,/g, ".").replace(/\s*\/\s*/, "/");
  if (bersih === "") throw new Error("Masih ada kotak kosong.");

  const bagian = bersih.split("/");
  const angka = /^[+-]?(\d+(\.\d*)?|\.\d+)$/;
  if (bersih.length > 30 || bagian.length > 2 || !bagian.every(b => angka.test(b))) {
    throw new Error(`"${teks}" bukan angka.`);
  }

  const [a, b] = bagian.map(s => {
    const koma = (s.split(".")[1] || "").length;
    return pecahan(BigInt(s.replace(".", "")), 10n ** BigInt(koma));
  });
  return b ? bagi(a, b) : a;
}
