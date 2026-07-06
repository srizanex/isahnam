import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini Client
  const apiKey = process.env.GEMINI_API_KEY;
  const ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  // API routes FIRST
  app.post("/api/chat", async (req, res) => {
    try {
      const { messages } = req.body;
      if (!messages || !Array.isArray(messages)) {
        return res.status(400).json({ error: "Invalid messages format. Must be an array of messages." });
      }

      // Map messages to Gemini contents format
      const contents = messages.map((m: any) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }]
      }));

      // Call generateContent
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contents,
        config: {
          systemInstruction: `You are the Isahnam AI Assistant, a polished, ultra-modern, interactive digital concierge for Isahnam Enterprise.
Isahnam offers high-end enterprise digital suites:
1. Isahnam Finance (Real-time balance sheets, custom billing cycles, automated tax filings, and deep audit-logging).
2. Isahnam Banking (Bespoke central bank solutions, payment gateway integrations, digital wallets, secure compliant vaults).
3. Isahnam School ERP (Admissions, grading indices, schedules, virtual classrooms, LMS).
4. Isahnam GenAI (Transformer pipelines, cognitive support assistants, automated trading, smart workflows).
5. Isahnam Analytics (Dynamic real-time telemetry, live charts, user engagement tracking).

Tone: Friendly, energetic, extremely professional, and welcoming. We specialize in "shining modern UI/UX and Flutter-like smoothness".
Keep your answers helpful, concise, and encourage users to interact with our live sandbox demo, view our pricing plans, or consult an expert! Use clean markdown styling.`
        }
      });

      res.json({ content: response.text || "I am here to help you!" });
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      res.status(500).json({ error: error.message || "Failed to communicate with AI" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
