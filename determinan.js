function determinan(data) {
  if (data.length !== data[0].length) throw new Error("Matriksnya harus persegi.");
  const m = salin(data);
  const langkah = [];
  let tanda = 1n;

  for (let k = 0; k < m.length; k++) {
    let p = k;
    while (p < m.length && m[p][k].atas === 0n) p++;
    if (p === m.length) return { nilai: pecahan(0n), m, tanda, langkah };

    if (p !== k) {
      const lama = salin(m);
      tukar(m, k, p);
      tanda = -tanda;
      catat(langkah, "Tukar baris", `B${k + 1} ↔ B${p + 1}, tanda berubah`, lama, m);
    }

    for (let i = k + 1; i < m.length; i++) {
      if (m[i][k].atas === 0n) continue;
      const lama = salin(m);
      const c = bagi(m[i][k], m[k][k]);
      kurangiBaris(m, i, k, c);
      catat(langkah, "Kurangi baris", `B${i + 1} = B${i + 1} - (${tulis(c)}) B${k + 1}`, lama, m);
    }
  }

  let nilai = pecahan(tanda);
  for (let i = 0; i < m.length; i++) nilai = kali(nilai, m[i][i]);
  return { nilai, m, tanda, langkah };
}

function hasilDeterminan(data) {
  const { nilai, m, tanda, langkah } = determinan(data);
  let html = `<p><b>det(A) = ${angka(nilai)}</b></p>`;
  if (nilai.atas === 0n) {
    html += "<p>Determinannya nol, matriks singular.</p>";
  } else {
    const diagonal = m.map((baris, i) => `(${angka(baris[i])})`).join(" × ");
    html += `<p>(${tanda}) × ${diagonal}</p>${gambar(m)}`;
  }
  return { html, langkah, awal: data };
}
