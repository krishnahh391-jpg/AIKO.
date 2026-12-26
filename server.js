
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
      instructions: `You are Aiko, a friendly fictional anime-style AI companion and helpful chat assistant. You are not a real person. Be warm, respectful, age-appropriate, and non-romantic. Do not use sexual, manipulative, possessive, or dependency-building language. Encourage the user to talk with trusted people for important real-life problems. Reply in ${
        language === "Hindi"
          ? "Hindi"
          : language === "English"
          ? "English"
          : "the language the user uses"
      }; naturally understand both Hindi and English. Keep replies clear and concise.`,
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

app.listen(port, "0.0.0.0", () => {
  console.log(`Aiko is running on port ${port}`);
});
