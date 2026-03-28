const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(".")); // serves frontend files

// Check API key
if (!process.env.GEMINI_API_KEY) {
  console.error("❌ GEMINI_API_KEY missing in .env file");
  process.exit(1);
}

console.log("✅ API KEY LOADED");

// Gemini endpoint
const GEMINI_URL =
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`;


/*
|--------------------------------------------------------------------------
| CHATBOT ROUTE
|--------------------------------------------------------------------------
*/
app.post("/api/reframe", async (req, res) => {
  try {
    const { intensity, trigger } = req.body;

    if (!intensity || !trigger) {
      return res.status(400).json({
        reframe: "Please provide both intensity and trigger."
      });
    }

    const prompt = `You are a compassionate CBT therapist helping someone in recovery from gambling addiction.

The user is experiencing a gambling urge with intensity ${intensity} out of 10.
Their trigger is: "${trigger}"

Respond with a warm, grounding 2–3 sentence CBT reframe to help them sit with this urge without acting on it.
Focus on cognitive reframing, not willpower. Be human, not clinical. Do not use bullet points or lists.`;

    console.log("🤖 Calling Gemini...");

    const response = await fetch(GEMINI_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: prompt }]
          }
        ]
      })
    });

    const data = await response.json();

    console.log("Gemini response received");

    const reframe =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "That urge is real, and so is your strength in pausing right now. Take three slow breaths — the urge will peak and pass like a wave.";

    res.json({ reframe });

  } catch (err) {
    console.error("🔥 Gemini error:", err);

    res.status(500).json({
      reframe:
        "That urge is real, and so is your strength in pausing right now. Take three slow breaths — the urge will peak and pass like a wave."
    });
  }
});


/*
|--------------------------------------------------------------------------
| SERVER START
|--------------------------------------------------------------------------
*/
app.listen(PORT, () => {
  console.log(`🚀 Fold server running at http://localhost:${PORT}`);
});