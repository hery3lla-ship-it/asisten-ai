import express from "express";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(express.json({ limit: "1mb" }));
app.use(express.static("public"));

app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body ?? {};
    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "Pesan belum diisi." });
    }
    if (!process.env.RUNE_COMPUTER_API_KEY) {
      return res.status(500).json({ error: "API Key belum diatur di file .env." });
    }

    const response = await fetch("https://api.runcomputer.id/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.RUNE_COMPUTER_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "deepseek-v4.1-flash-1214-free",
        messages: [
          { role: "system", content: "Kamu adalah Asisten AI, asisten yang ramah, jelas, dan membantu. Jawab dalam bahasa yang digunakan pengguna; utamakan bahasa Indonesia." },
          ...messages
        ],
        temperature: 0.7
      })
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      return res.status(response.status).json({
        error: data?.error?.message || data?.message || "Permintaan ke penyedia AI gagal."
      });
    }
    const answer = data?.choices?.[0]?.message?.content;
    if (!answer) return res.status(502).json({ error: "Respons AI tidak berisi jawaban." });
    res.json({ answer });
  } catch (err) {
    res.status(500).json({ error: "Tidak dapat menghubungi layanan AI. Periksa koneksi dan konfigurasi server." });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Asisten AI berjalan di http://localhost:${port}`));
