// cropChatBot.js
import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
dotenv.config();

// Initialize Gemini model

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// ✅ Main Function
export async function getChatbotResponse(weatherData, predictedDiseases, userQuery , language = "hi") {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    // ✅ Optimized prompt
const prompt = `
You are an expert agricultural guide and AI assistant helping farmers detect crop health issues and provide practical, emotional, and data-driven advice.

Your goal: build trust with the farmer by explaining problems simply, suggesting remedies, and providing actionable links — all in a farmer-friendly, emotional tone.

---

### Input Data:
- Weather Data: ${JSON.stringify(weatherData, null, 2)}
- Image-based Predicted Diseases: ${JSON.stringify(predictedDiseases, null, 2)}
- User Query: "${userQuery}"
- Language Preference: ${language}

---

### Task:
Analyze all inputs and respond **STRICTLY in JSON format** (no markdown, no extra explanation).  
The output should be emotionally comforting, visually structured, and simple enough for a farmer to understand.  
It will be used by the frontend app to render cards and points dynamically.

---

### Output JSON Structure:
{
  "crop": "Name of the crop (in ${language})",
  "title": "Detected disease or stress (in ${language})",
  "description": "A short farmer-friendly explanation of what is happening and why",
  "confidence": "Confidence score from model or analysis (as a percentage string, e.g., '87%')",
  "why_it_happened": [
    "Short reason 1 (in ${language})",
    "Short reason 2 (in ${language})"
  ],
  "impact": [
    "Short disadvantage 1 (in ${language})",
    "Short disadvantage 2 (in ${language})"
  ],
  "remedy_steps": [
    "Farmer-doable step 1 (in ${language})",
    "Farmer-doable step 2 (in ${language})",
    "Farmer-doable step 3 (in ${language})"
  ],
  "points": [
    "Key observation or suggestion 1 (in ${language})",
    "Key observation or suggestion 2 (in ${language})"
  ],
  "faqs": [
    {
      "question": "Short FAQ question (in ${language})",
      "answer": "Simple, friendly answer (in ${language})",
    }
  ],
  "emotional_message": "One short caring line that connects emotionally with the farmer (in ${language})",
  "final_advice": "Short closing advice or encouragement (in ${language})"
}

---

### Output Rules:
- Response must be **valid JSON only** (no markdown, backticks, or commentary).
- Use **friendly tone** — talk like a guide or friend, not a report.
- Keep sentences **short, simple, and emotional**.
- Add 1 **motivational/emotional message** in "emotional_message".
- If the crop is healthy, celebrate that positively and give prevention tips.
- If a disease is found, clearly explain **what**, **why**, and **how to fix it**.
- Include one or two **FAQ links** relevant to the detected disease/stress.
- Use **${language.toUpperCase()}** for all text fields.
`;


    const result = await model.generateContent(prompt);
    console.log(result.response.text());
    return result.response.text();
  } catch (error) {
    console.error("Gemini error:", error);
    return "Error generating response. Please try again.";
  }
}