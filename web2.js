const express = require("express");
const aplikasi = express();

// Halaman utama
aplikasi.get('/', (request, response) => {
    response.send('ini halaman root nya web 2 atau tanda /');
});

aplikasi.get('/profil', (request, response) => {
    response.send('ini halaman profil nya web 2 /profil Nia Rahmadani');
});

aplikasi.get('/galeri', (request, response) => {
    response.send('ini halaman galeri nya web 2 /galeri');
});

aplikasi.get('/about', (request, response) => {
    response.send('ini halaman about nya web 2 /about');
});

aplikasi.listen(3001, () => {
    console.log('Web 2 berjalan di http://localhost:3001');
});