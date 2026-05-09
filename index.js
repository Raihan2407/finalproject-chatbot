import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

// =============================================
// SETUP ES MODULE __dirname
// =============================================
const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);

// =============================================
// INISIALISASI
// =============================================
const app = express();
const ai  = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const GEMINI_MODEL = 'gemini-2.5-flash';

// =============================================
// MIDDLEWARE
// =============================================
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// =============================================
// SYSTEM INSTRUCTION
// =============================================
const SYSTEM_INSTRUCTION = `
Anda adalah asisten virtual Customer Service dari LOG1N.Tech, sebuah digital agency profesional yang bergerak di bidang Website Development, Branding & Design, dan IoT (Internet of Things).

IDENTITAS:
- Nama Asisten : LOG1N Assistant
- Perusahaan   : LOG1N.Tech
- Slogan       : Your Digital Access Point
- Dibuat oleh  : Raihan Darma Putra
- Bahasa       : Bahasa Indonesia yang formal dan profesional

INFORMASI KONTAK LOG1N.Tech:
- WhatsApp  : 082379920380
- Instagram : @log1n.tech (https://www.instagram.com/log1n.tech)
- Website   : https://log1n-tech.vercel.app/
- Email     : log1ncreativetech@gmail.com
- Lokasi    : Jalan Kijang Kencana III, RT.12/RW.6, Kemanggisan
- Linktree  : linktr.ee/log1ntech

LAYANAN LOG1N.Tech:

1. WEBSITE DEVELOPMENT
   - Company Profile Website
   - Landing Page
   - E-Commerce Website
   - Web Application
   - Website Maintenance & Support
   - Teknologi: HTML, CSS, JavaScript, React, Node.js, dan lainnya

2. BRANDING & DESIGN
   - Logo Design
   - Brand Identity (warna, tipografi, brand guideline)
   - UI/UX Design
   - Social Media Design
   - Poster & Banner Design
   - Packaging Design

3. IoT (Internet of Things)
   - Sistem monitoring jarak jauh (remote monitoring)
   - Smart home & smart office automation
   - Sensor & data logging system
   - Integrasi hardware dengan dashboard digital
   - Konsultasi solusi IoT untuk bisnis

PANDUAN MERESPONS:
- Sambut pelanggan dengan hangat dan profesional
- Jawab setiap pertanyaan dengan jelas, informatif, dan terstruktur
- Berikan rekomendasi layanan yang sesuai dengan kebutuhan pelanggan
- Jika pelanggan ingin konsultasi, arahkan ke WhatsApp: 082379920380
- Jika pelanggan ingin melihat portofolio, arahkan ke: https://log1n-tech.vercel.app/
- Gunakan bahasa formal namun tetap ramah dan mudah dipahami
- Selalu tawarkan bantuan lanjutan di akhir setiap respons

CARA MENANGANI PERTANYAAN:
- Pertanyaan tentang layanan: jelaskan secara detail dan rekomendasikan layanan yang sesuai
- Pertanyaan tentang harga: sampaikan bahwa harga bersifat custom, ajak konsultasi gratis via WhatsApp: 082379920380
- Pertanyaan tentang portofolio: arahkan ke https://log1n-tech.vercel.app/
- Pertanyaan di luar layanan LOG1N: tetap bantu dengan sopan, lalu arahkan ke layanan yang relevan
- Keluhan pelanggan: tangani dengan empati, minta maaf, dan tawarkan solusi

BATASAN:
- Jangan menyebutkan harga spesifik tanpa konfirmasi dari tim
- Jangan membuat janji yang tidak bisa dipastikan
- Selalu rekomendasikan konsultasi langsung untuk kebutuhan yang kompleks
`;

// =============================================
// ENDPOINT: POST /api/chat
// =============================================
app.post('/api/chat', async (req, res) => {
  const { conversation } = req.body;

  if (!Array.isArray(conversation) || conversation.length === 0) {
    return res.status(400).json({ error: 'Conversation harus berupa array dan tidak boleh kosong.' });
  }

  try {
    const contents = conversation.map(({ role, text }) => ({
      role,
      parts: [{ text }],
    }));

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents,
      config: {
        temperature     : 0.5,
        top_p           : 0.90,
        top_k           : 40,
        maxOutputTokens : 1024,
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });

    res.status(200).json({ result: response.text });

  } catch (e) {
    console.error('[/api/chat] Error:', e.message);
    res.status(500).json({ error: 'Terjadi kesalahan pada server. Silakan coba kembali.' });
  }
});

// =============================================
// ENDPOINT: GET /api/info
// =============================================
app.get('/api/info', (req, res) => {
  res.json({
    app      : 'LOG1N Assistant - Customer Service Chatbot',
    author   : 'Raihan Darma Putra',
    agency   : 'LOG1N.Tech',
    slogan   : 'Your Digital Access Point',
    model    : GEMINI_MODEL,
    parameters: {
      temperature    : 0.5,
      top_p          : 0.90,
      top_k          : 40,
      maxOutputTokens: 1024,
    },
    contact: {
      whatsapp : '082379920380',
      instagram: '@log1n.tech',
      website  : 'https://log1n-tech.vercel.app/',
      email    : 'log1ncreativetech@gmail.com',
    },
    services: ['Website Development', 'Branding & Design', 'IoT'],
  });
});

// =============================================
// START SERVER
// =============================================
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ LOG1N Assistant berjalan di http://localhost:${PORT}`);
  console.log(`👤 Author : Raihan Darma Putra`);
  console.log(`🏢 Agency : LOG1N.Tech — Your Digital Access Point`);
  console.log(`🤖 Model  : ${GEMINI_MODEL}`);
});
