
const express = require("express");
const cors = require("cors");
const { GoogleGenAI } = require("@google/genai");

const app = express();
app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

app.post("/chat", async (req, res) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: req.body.message
    });
    res.json({ reply: response.text });
  } catch (error) {
    res.status(500).json({ error: "AI connection failed" });
  }
});

app.get("/", (req, res) => res.send("ZERO AI ONLINE"));

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("ZERO AI running on port " + PORT);
});
