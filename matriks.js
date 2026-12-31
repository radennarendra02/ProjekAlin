// operasi baris yang dipakai semua fitur
const salin = m => m.map(baris => [...baris]);

function tukar(m, i, j) {
  [m[i], m[j]] = [m[j], m[i]];
}

function kaliBaris(m, i, k) {
  m[i] = m[i].map(x => kali(x, k));
}

// Bi = Bi - k * Bj
function kurangiBaris(m, i, j, k) {
  m[i] = m[i].map((x, c) => kurang(x, kali(k, m[j][c])));
}

function kaliMatriks(a, b) {
  return a.map(baris => b[0].map((_, j) =>
    baris.reduce((total, x, i) => tambah(total, kali(x, b[i][j])), pecahan(0n))));
}

function catat(langkah, jenis, ket, sebelum, m) {
  langkah.push({ nomor: langkah.length + 1, jenis, ket, sebelum, sesudah: salin(m) });
}
