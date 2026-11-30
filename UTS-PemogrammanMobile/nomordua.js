const mahasiswa = { nama : 'Siti Aminah', alamat : null};

console.log(`Kota: ${mahasiswa.alamat?.kota ?? 'Alamat tidak tercatat'}`);
console.log(`Alamat: ${mahasiswa.alamat ?? 'Alamat tidak tercatat'}`);