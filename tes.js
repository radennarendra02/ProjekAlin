// jalankan: node tes.js
const fs = require("fs"), assert = require("assert");
const kode = ["pecahan", "matriks", "reduksi", "determinan", "invers", "spl"]
  .map(n => fs.readFileSync(`${__dirname}/js/${n}.js`, "utf8")).join("\n");

eval(kode + `
const M = t => t.split(";").map(b => b.split(" ").map(baca));
const T = m => m.map(b => b.map(tulis).join(" ")).join(";");
const det = t => tulis(determinan(M(t)).nilai);

assert.equal(tulis(baca("-0,5")), "-1/2");
assert.equal(tulis(baca("-1.25/-5")), "1/4");
for (const salah of ["", "abc", "1/0"]) assert.throws(() => baca(salah));
assert.equal(tulis(baca("+3 / 4")), "3/4");
assert.equal(det("1 0;0 1"), "1");
assert.equal(det("0 1;1 0"), "-1");
assert.equal(det("1 2;2 4"), "0");
assert.equal(det("1/2 1/3;0.25 2"), "11/12");
assert.equal(T(reduksi(M("0 0;0 2")).m), "0 1;0 0");
assert.equal(T(invers(M("4 7;2 6")).inv), "3/5 -7/10;-1/5 2/5");
assert.equal(invers(M("1 2;2 4")).ada, false);
assert.deepEqual(solusi(spl(M("1 1 1 6;0 2 5 -4;2 5 -1 27"))), ["x1 = 5", "x2 = 3", "x3 = -2"]);
assert.equal(spl(M("1 1 2;1 1 3")).jenis, "Tidak ada solusi");
assert.equal(solusi(spl(M("1 2 -1 3;2 4 -2 6")))[0], "x1 = 3 - (2) t1 + (1) t2");
console.log("Semua tes lulus");
`);
