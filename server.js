const express = require("express");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const HF_API_KEY = process.env.HF_API_KEY;

app.post("/chat", async (req, res) => {
  const userMessage = req.body.message;
  try {
    const response = await axios.post(
      "https://api-inference.huggingface.co/models/gpt2",
      { inputs: `You are Mentorix AI — a supportive student assistant. Reply to: ${userMessage}` },
      { headers: { Authorization: `Bearer ${HF_API_KEY}` } }
    );

    const reply = response.data[0]?.generated_text || "Sorry, I couldn't process that.";
    res.json({ reply });
  } catch (err) {
    console.error(err);
    res.json({ reply: "Sorry, something went wrong." });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Mentorix backend running on port ${PORT}`));
