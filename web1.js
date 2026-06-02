const express = require("express");
const aplikasi = express();

aplikasi.get('/', (request, response) => {
    response.send('ini halaman rootnya web 1 atau tanda /');
});

aplikasi.get('/produk', (request, response) => {
    response.send('ini halaman produk nya web 1 /produk');
});

aplikasi.get('/layanan', (request, response) => {
    response.send('ini halaman layanan nya web 1 /layanan');
});

aplikasi.get('/kontak', (request, response) => {
    response.send('ini halaman kontak nya web 1 /kontak');
});

aplikasi.listen(3000, () => {
    console.log('web 1 berjalan di port http://localhost:3000');
});