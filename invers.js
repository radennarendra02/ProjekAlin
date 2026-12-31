function invers(data) {
  const n = data.length;
  if (n !== data[0].length) throw new Error("Matriksnya harus persegi.");

  // gabung jadi [A | I]
  const awal = data.map((baris, i) =>
    [...baris, ...baris.map((_, j) => pecahan(i === j ? 1n : 0n))]);
  const { m, langkah, pivot } = reduksi(awal, n);
  if (pivot.length < n) return { ada: false, awal, langkah };

  const inv = m.map(baris => baris.slice(n));
  return { ada: true, inv, cek: kaliMatriks(data, inv), awal, langkah };
}

function hasilInvers(data) {
  const h = invers(data);
  let html = "<p>Matriks singular, jadi tidak punya invers.</p>";
  if (h.ada) {
    html = `<p>Invers A</p>${gambar(h.inv)}<p>Cek: A × invers A harus jadi matriks identitas</p>${gambar(h.cek)}`;
  }
  return { html, langkah: h.langkah, awal: h.awal, garis: data.length };
}
