# LOG1N Assistant — Customer Service Chatbot

**LOG1N Assistant** adalah chatbot Customer Service berbasis kecerdasan buatan yang dirancang untuk melayani calon klien dan pelanggan **LOG1N Digital Agency** — sebuah agency profesional yang bergerak di bidang **Website Development**, **Branding & Design**, dan **IoT (Internet of Things)**.

> **Final Project** — AI Productivity and AI API Integration for Developers  
> Organized by **Hacktiv8** | Author: **Raihan Darma Putra**

---

## 💡 Use Case

**Customer Service Bot** untuk LOG1N Digital Agency dengan kemampuan:

- Memberikan informasi lengkap tentang layanan LOG1N
- Membantu calon klien memahami perbedaan setiap layanan
- Memberikan estimasi dan rekomendasi layanan sesuai kebutuhan
- Mengarahkan pelanggan untuk konsultasi lebih lanjut
- Menjawab pertanyaan umum seputar proses pengerjaan, waktu, dan kontak

---

## ✨ Fitur Unggulan

| Fitur | Keterangan |
|---|---|
| 🧠 **Multi-turn Conversation** | Chatbot mengingat seluruh konteks percakapan (memory) |
| 🎯 **Domain Spesifik** | Fokus pada layanan LOG1N — Website, Branding, IoT |
| 💬 **Markdown Rendering** | Jawaban dirender lengkap dengan bold, list, dan code block |
| 📌 **Quick Prompts** | Sidebar berisi pertanyaan umum siap pakai |
| 🔄 **Reset Percakapan** | Tombol untuk memulai sesi baru |
| ⏱️ **Timestamp Pesan** | Setiap pesan ditampilkan dengan waktu pengiriman |
| 📱 **Responsive Design** | Tampilan adaptif untuk desktop dan mobile |
| 🎨 **Branding LOG1N** | UI menggunakan warna dan identitas brand LOG1N |

---

## ⚙️ Konfigurasi Parameter Gemini

| Parameter | Nilai | Alasan Pemilihan |
|---|---|---|
| `temperature` | `0.5` | Lebih rendah — menjaga jawaban CS tetap konsisten dan terkontrol |
| `top_p` | `0.90` | Nucleus sampling — jawaban tetap fokus pada konteks layanan |
| `top_k` | `40` | Membatasi pilihan token untuk respons yang profesional |
| `maxOutputTokens` | `1024` | Cukup untuk jawaban CS yang informatif dan tidak berlebihan |
| `systemInstruction` | ✅ | Mendefinisikan persona Customer Service LOG1N secara eksplisit |

---

## 🏢 Tentang LOG1N Digital Agency

LOG1N adalah digital agency yang menyediakan solusi digital end-to-end:

### 🌐 Website Development
- Company Profile Website
- Landing Page
- E-Commerce Website
- Web Application
- Website Maintenance & Support

### 🎨 Branding & Design
- Logo Design
- Brand Identity (warna, tipografi, brand guideline)
- UI/UX Design
- Social Media Design
- Poster & Banner Design

### 📡 IoT (Internet of Things)
- Sistem monitoring jarak jauh
- Smart home & smart office automation
- Sensor & data logging system
- Integrasi hardware dengan dashboard digital
- Konsultasi solusi IoT untuk bisnis

---

## 🛠️ Tech Stack

| Teknologi | Kegunaan |
|---|---|
| **Node.js v18+** | Runtime JavaScript |
| **Express.js** | Backend REST API |
| **@google/genai** | Integrasi Google Gemini 2.5 Flash |
| **dotenv** | Manajemen environment variables |
| **cors** | Mengizinkan cross-origin request |
| **Vanilla JS** | Frontend tanpa framework tambahan |
| **HTML + CSS** | Tampilan antarmuka pengguna |

---

## 📁 Struktur Project

```
log1n-customer-service-chatbot/
├── index.js              # Backend: Express server + endpoint /api/chat
├── public/
│   ├── index.html        # Frontend: Halaman utama chatbot
│   ├── style.css         # Styling: Dark navy & orange (brand LOG1N)
│   └── script.js         # Logic: Fetch API, render markdown, memory
├── .env                  # API Key (tidak di-push ke GitHub)
├── .env.example          # Template file .env
├── .gitignore            # Exclude: .env, node_modules, package-lock.json
├── package.json          # Metadata & dependencies
└── README.md             # Dokumentasi project
```

---

## 🚀 Cara Menjalankan

### 1. Clone repository
```bash
git clone https://github.com/raihandarmaputra/log1n-customer-service-chatbot.git
cd log1n-customer-service-chatbot
```

### 2. Install dependencies
```bash
npm install
```

### 3. Buat file `.env`
```bash
cp .env.example .env
```
Isi dengan Gemini API Key:
```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=3000
```
> 🔑 Dapatkan API Key gratis di: https://aistudio.google.com/u/0/api-keys

### 4. Jalankan server
```bash
node index.js
```

### 5. Buka di browser
```
http://localhost:3000
```

---

## 📡 API Endpoint

### `POST /api/chat`

**Request Body:**
```json
{
  "conversation": [
    { "role": "user", "text": "Apa saja layanan yang tersedia di LOG1N?" },
    { "role": "model", "text": "LOG1N menyediakan tiga layanan utama..." },
    { "role": "user", "text": "Berapa estimasi harga website company profile?" }
  ]
}
```

**Response:**
```json
{
  "result": "Untuk harga website company profile, kami menyesuaikan dengan kebutuhan klien. Kami menyarankan untuk melakukan konsultasi gratis terlebih dahulu..."
}
```

### `GET /api/info`

```json
{
  "app": "LOG1N Assistant - Customer Service Chatbot",
  "author": "Raihan Darma Putra",
  "agency": "LOG1N Digital Agency",
  "model": "gemini-2.5-flash",
  "parameters": {
    "temperature": 0.5,
    "top_p": 0.90,
    "top_k": 40,
    "maxOutputTokens": 1024
  },
  "services": ["Website Development", "Branding & Design", "IoT"]
}
```

---

## 📌 Catatan Penting

- File `.env` **tidak** di-push ke GitHub karena berisi API Key yang bersifat rahasia
- Folder `node_modules` **tidak** di-push — generate ulang dengan `npm install`
- Frontend diakses langsung di `http://localhost:3000` (di-serve oleh Express)

---

## 📞 Kontak LOG1N

| Platform | Info |
|---|---|
| Email | hello@log1n.id |
| Instagram | @log1n.id |
| Website | www.log1n.id |

---

## 👨‍💻 Author

**Raihan Darma Putra**  
Final Project — AI Productivity and AI API Integration for Developers  
Organized by Hacktiv8 | Supported by Google.org & Asian Development Bank
