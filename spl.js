function spl(data) {
  const n = data[0].length - 1;
  const { m, langkah, pivot } = reduksi(data, n);
  const bebas = [];
  for (let j = 0; j < n; j++) {
    if (!pivot.includes(j)) bebas.push(j);
  }

  // baris 0 = bukan nol berarti tidak ada solusi
  const buntu = m.some(b => b[n].atas !== 0n && b.slice(0, n).every(x => x.atas === 0n));
  let jenis = bebas.length ? "Banyak solusi" : "Solusi tunggal";
  if (buntu) jenis = "Tidak ada solusi";
  return { m, langkah, pivot, bebas, jenis };
}

function solusi({ m, pivot, bebas }, format = tulis) {
  const jawab = [];
  bebas.forEach((j, t) => jawab[j] = `x${j + 1} = t${t + 1} (bebas)`);

  pivot.forEach((j, i) => {
    let teks = `x${j + 1} = ${format(m[i].at(-1))}`;
    bebas.forEach((b, t) => {
      const c = m[i][b];
      if (c.atas > 0n) teks += ` - (${format(c)}) t${t + 1}`;
      if (c.atas < 0n) teks += ` + (${format(pecahan(-c.atas, c.bawah))}) t${t + 1}`;
    });
    jawab[j] = teks;
  });
  return jawab;
}

function hasilSPL(data) {
  const h = spl(data);
  let html = `<p><b>${h.jenis}</b></p>`;
  if (h.jenis === "Tidak ada solusi") {
    html += "<p>Ada baris 0 = bilangan bukan nol.</p>";
  } else {
    html += solusi(h, angka).join("<br>");
  }
  return { html, langkah: h.langkah, awal: data, garis: data[0].length - 1 };
}
