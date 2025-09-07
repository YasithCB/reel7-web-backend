import express from "express";
import fs from "fs";
import cors from "cors";

const app = express();
const PORT = 5000;

// Enable CORS for all origins
app.use(cors());

// OR only allow your frontend
// app.use(cors({ origin: "http://localhost:3000" }));

// Load movies from JSON
let movies = JSON.parse(fs.readFileSync("movies.json", "utf-8"));

// Middleware for logging every request
app.use((req, res, next) => {
    const time = new Date().toISOString();
    console.log(`[${time}] ${req.method} ${req.url}`);
    next();
});

app.get("/movie", (req, res) => {
    const movieName = req.query.name?.toLowerCase();

    if (!movieName) {
        console.warn("❌ No movie name provided in query.");
        return res.status(400).json({ error: "Movie name is required" });
    }

    console.log(`🔍 Searching for movie: "${movieName}"`);

    const movie = movies.find(m =>
        m.name.toLowerCase().includes(movieName)
    );

    if (!movie) {
        console.warn(`⚠️ Movie not found: "${movieName}"`);
        return res.status(404).json({ error: "Movie not found" });
    }

    console.log(`✅ Found: ${movie.name} → LinkID : ${movie.linkId}`);
    res.json({ link: `https://t.me/reel7_by_K9ORA/${movie.linkId}` });
});

app.listen(PORT, () => {
    console.log("====================================");
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log("====================================");
});
