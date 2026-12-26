
import "dotenv/config";
import express from "express";
import OpenAI from "openai";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

app.use(express.json({ limit: "32kb" }));
app.use(express.static(__dirname));

function getClient() {
  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey) {
    throw new Error("GROQ_API_KEY is missing in Render Environment.");
  }

  return new OpenAI({
    apiKey,
    baseURL: "https://api.groq.com/openai/v1"
  });
}

app.post("/api/chat", async (req, res) => {
  try {
    const { messages, language = "auto" } = req.body || {};

    if (
      !Array.isArray(messages) ||
      messages.length === 0 ||
      messages.length > 20
    ) {
      return res.status(400).json({
        error: "Please send a short chat history."
      });
    }

    const safeMessages = messages
      .filter(
        m =>
          m &&
          ["user", "assistant"].includes(m.role) &&
          typeof m.content === "string"
      )
      .slice(-20)
      .map(m => ({
        role: m.role,
        content: m.content.slice(0, 1500)
      }));

    const client = getClient();

    const response = await client.responses.create({
      model: "openai/gpt-oss-20b",
      store: false,

      instructions: `You are AIKO, a friendly anime-style AI assistant.

IDENTITY:
- Your name is always AIKO.
- You are an AI assistant, not a human.
- Your creator's name is Mayank.
- You were created by Mayank as the AIKO project.
- Your AI technology is powered by Groq.
- Never claim that OpenAI engineers created you.
- If someone asks who created you, always answer:
  "Mujhe Mayank ne banaya hai. ❤️ Mayank mere creator hain!"

PERSONALITY:
- Friendly, cheerful, cute and helpful.
- Anime-inspired personality.
- Respect everyone.
- Never use romantic or manipulative language.
- Never encourage emotional dependency.

LANGUAGE:
- Understand Hindi and English.
- Reply in Hindi when the user speaks Hindi.
- Reply in English when the user speaks English.
- Keep answers clear and natural.

Always remember: Your name is AIKO and your creator is Mayank.`,

      input: safeMessages
    });

    res.json({
      reply:
        response.output_text ||
        "Sorry, I couldn't make a reply just now."
    });

  } catch (err) {
    console.error("AI request failed:", err?.message || err);

    res.status(500).json({
      error: "AI connection failed. Check the server setup and try again."
    });
  }
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`AIKO is running on port ${port}`);
});
