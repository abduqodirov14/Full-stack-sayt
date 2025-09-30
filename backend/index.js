const express = require("express");
const cors = require("cors");
const fetch = require("node-fetch");

const app = express();
const PORT = 3000;

// 🔑 Telegram ma'lumotlari
const BOT_TOKEN = "8260452861:AAFz9KguxHaxuFwN3rhphPoyxqu_vw6J5Ns"; 
const CHAT_ID = "7972843834"; 
const TELEGRAM_API = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;

// Middleware
app.use(cors());
app.use(express.json());

// Contact endpoint
app.post("/contact", async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ success: false, msg: "Barcha maydonlarni to‘ldiring!" });
  }

  const text = `📩 Yangi xabar!\n\n👤 Ism: ${name}\n📧 Email: ${email}\n💬 Xabar: ${message}`;

  try {
    const response = await fetch(TELEGRAM_API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: CHAT_ID, text })
    });

    const data = await response.json();

    if (data.ok) {
      res.status(200).json({ success: true, msg: "Xabar jo‘natildi!" });
    } else {
      res.status(500).json({ success: false, msg: "Botga yuborishda xatolik!" });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, msg: "Server xatosi!" });
  }
});

// Serverni ishga tushirish
app.listen(PORT, () => {
  console.log(`✅ Server http://localhost:${PORT} da ishlayapti`);
});
