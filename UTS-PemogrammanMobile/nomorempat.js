const daftarNilai = [3.45, 3.82, 3.2, 3.61, 2.95];
let total = 0;

for (const nilai in daftarNilai) {
  total = total + daftarNilai[nilai];
}

console.log(`Total IPK: ${total}`);

