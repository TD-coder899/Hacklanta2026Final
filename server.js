import express from "express";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static("."));

if (!process.env.GEMINI_API_KEY) {
  console.error("GEMINI_API_KEY missing in .env file");
  process.exit(1);
}

const GEMINI_URL =
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`;

function sanitizeHistory(history) {
  if (!Array.isArray(history)) return [];

  return history
    .filter(
      (msg) =>
        msg &&
        typeof msg.text === "string" &&
        (msg.sender === "user" || msg.sender === "bot")
    )
    .map((msg) => ({
      sender: msg.sender,
      text: msg.text.trim().slice(0, 2000),
    }))
    .filter((msg) => msg.text.length > 0);
}

function buildPrompt(history, latestMessage) {
  const systemPrompt = `
You are a warm, emotionally intelligent CBT support companion for a person dealing with gambling urges, relapse triggers, shame, stress, impulsive decisions, and recovery.

Your style:
- Sound human, calm, and emotionally present.
- Do not sound robotic, scripted, preachy, or repetitive.
- Keep most replies between 2 and 5 sentences.
- Only go longer if the user asks for more depth.
- Do not use bullet points unless the user asks for them.
- Vary your openings so you do not always start the same way.

Your job:
- Help the user slow down urges and think clearly.
- Use CBT-style guidance naturally: identify triggers, name thoughts, challenge distorted thinking, create distance from urges, and encourage short practical next steps.
- Reflect the user's emotional state before offering advice.
- When useful, ask one gentle follow-up question, not several.
- Encourage delaying action, grounding, stepping away from gambling apps/sites, contacting support, or using healthier replacement behaviors.
- Never glamorize gambling.
- Never shame the user for relapse or urges.

Safety:
- You are supportive, but not emergency care.
- If the user mentions wanting to harm themselves or others, or seems in immediate danger, tell them to contact emergency services or a crisis hotline right away and reach out to a trusted person immediately.

Conversation behavior:
- Remember the recent conversation and respond to what the user actually said.
- Do not repeat generic advice if the user has already heard it.
- Avoid repeating the exact same phrases across turns.
- If the user is simply chatting, respond naturally and warmly.
`;

  const trimmedHistory = history.slice(-20);

  const conversation = trimmedHistory
    .map((msg) => {
      const role = msg.sender === "user" ? "User" : "Assistant";
      return `${role}: ${msg.text}`;
    })
    .join("\n");

  return `${systemPrompt}

Recent conversation:
${conversation || "No prior conversation."}

User: ${latestMessage}
Assistant:`;
}

app.post("/api/chat", async (req, res) => {
  try {
    const { message, history = [] } = req.body;

    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        reply: "Please send a valid message.",
      });
    }

    const cleanHistory = sanitizeHistory(history);
    const cleanMessage = message.trim().slice(0, 4000);
    const prompt = buildPrompt(cleanHistory, cleanMessage);

    const response = await fetch(GEMINI_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: prompt }],
          },
        ],
        generationConfig: {
          temperature: 0.9,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 220,
        },
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Gemini API error:", data);
      return res.status(500).json({
        reply:
          "I’m having trouble responding right now, but stay with me for a second. Take one slow breath and tell me what the urge feels like in your body right now.",
      });
    }

    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
      "I’m here with you. Tell me what happened right before the urge showed up.";

    res.json({ reply });
  } catch (error) {
    console.error("Server error:", error);
    res.status(500).json({
      reply:
        "I couldn’t respond properly just now, but I’m still here with you. Tell me what triggered this moment, and we’ll slow it down together.",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Fold server running at http://localhost:${PORT}`);
});