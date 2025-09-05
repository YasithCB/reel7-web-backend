import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;
const BOT_TOKEN = process.env.BOT_TOKEN;
const CHANNEL_ID = process.env.CHANNEL_ID;

// Search endpoint
app.get("/api/search", async (req, res) => {
    const query = req.query.name?.toLowerCase();
    if (!query) return res.json({ exists: false });

    try {
        const url = `https://api.telegram.org/bot${BOT_TOKEN}/getUpdates`;
        const response = await fetch(url);
        const data = await response.json();

        const messages = data.result.map(r => r.message).filter(Boolean);

        const found = messages.find(m => {
            const textMatch = m.text && m.text.toLowerCase().includes(query);
            const captionMatch = m.caption && m.caption.toLowerCase().includes(query);
            const docMatch =
                m.document && m.document.file_name &&
                m.document.file_name.toLowerCase().includes(query);
            return textMatch || captionMatch || docMatch;
        });

        if (found) {
            const link = `https://t.me/${CHANNEL_ID}/${found.message_id}`;
            return res.json({ exists: true, link });
        }

        res.json({ exists: false });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
});


app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
