// Gauss-Jordan. batas = jumlah kolom yang boleh jadi pivot
function reduksi(data, batas = data[0].length) {
  const m = salin(data);
  const langkah = [];
  const pivot = [];
  let r = 0;

  for (let k = 0; k < batas && r < m.length; k++) {
    let p = r;
    while (p < m.length && m[p][k].atas === 0n) p++;
    if (p === m.length) continue;

    if (p !== r) {
      const lama = salin(m);
      tukar(m, r, p);
      catat(langkah, "Tukar baris", `B${r + 1} ↔ B${p + 1}`, lama, m);
    }

    if (tulis(m[r][k]) !== "1") {
      const lama = salin(m);
      const c = bagi(pecahan(1n), m[r][k]);
      kaliBaris(m, r, c);
      catat(langkah, "Kali baris", `B${r + 1} = (${tulis(c)}) B${r + 1}`, lama, m);
    }

    for (let i = 0; i < m.length; i++) {
      const c = m[i][k];
      if (i === r || c.atas === 0n) continue;
      const lama = salin(m);
      kurangiBaris(m, i, r, c);
      catat(langkah, "Kurangi baris", `B${i + 1} = B${i + 1} - (${tulis(c)}) B${r + 1}`, lama, m);
    }

    pivot.push(k);
    r++;
  }
  return { m, langkah, pivot };
}

function hasilReduksi(data) {
  const { m, langkah, pivot } = reduksi(data);
  const html = `<p>Bentuk MEBT (rank ${pivot.length})</p>${gambar(m)}`;
  return { html, langkah, awal: data };
}
