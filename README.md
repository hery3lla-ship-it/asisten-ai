# Asisten AI

Chatbot web sederhana menggunakan RunComputer API dan model DeepSeek.

## Menjalankan di komputer

1. Instal Node.js versi 18 atau lebih baru.
2. Ekstrak folder ini.
3. Salin `.env.example` menjadi `.env`.
4. Isi `RUNE_COMPUTER_API_KEY` dengan API key RunComputer milikmu.
5. Buka terminal di folder ini, lalu jalankan:

   ```bash
   npm install
   npm start
   ```

6. Buka `http://localhost:3000`.

## Penting

- Jangan pernah membagikan file `.env` atau API key.
- Jangan memasukkan API key ke `public/index.html`.
- Untuk dipakai publik, deploy aplikasi ini ke hosting yang mendukung Node.js dan atur environment variable `RUNE_COMPUTER_API_KEY` di dashboard hosting.
- Endpoint dan nama model mengikuti contoh yang diberikan. Jika penyedia mengubah endpoint/model atau format respons, sesuaikan `server.js`.
