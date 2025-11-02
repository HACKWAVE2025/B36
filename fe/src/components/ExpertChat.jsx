import React, { useState } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI("AIzaSyA590wqcv4IQD6xIHUYe3k_er4gGwDoPAQ");

export default function App({chatOpen}) {
  const [messages, setMessages] = useState([
    { text: "👋 Hello / హలో! I'm your Farm Assistant. Tell me your crop issue.", sender: "bot" },
  ]);
  const [input, setInput] = useState("");
  const [language, setLanguage] = useState("en");
  const [listening, setListening] = useState(false);
  const [count, setCount] = useState(0);

  const addMessage = (text, sender) => {
    setMessages((prev) => [...prev, { text, sender }]);
  };

  const speak = (text) => {
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = language === "te" ? "te-IN" : "en-IN";
    speechSynthesis.speak(utter);
  };

  const getGeminiResponse = async (msg) => {
    try {
      const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
      const prompt =
        language === "te"
          ? `మీరు ఒక వ్యవసాయ సహాయకుడు. రైతు పంట వ్యాధులు మరియు సమస్యలు అడుగుతున్నాడు. సరళమైన సమాధానం ఇవ్వండి: ${msg}`
          : `You are a friendly farm assistant helping a farmer identify crop diseases. Reply simply: ${msg}`;

      const result = await model.generateContent(prompt);
      let reply = result.response.text();

      if (count >= 3) {
        reply +=
          language === "te"
            ? "\n📷 మీరు పంట చిత్రం స్కాన్ చేస్తే ఖచ్చితమైన వ్యాధిని తెలుసుకోవచ్చు."
            : "\n📷 You can scan your crop image to know the exact disease.";
        setCount(0);
      } else {
        setCount(count + 1);
      }

      addMessage(reply, "bot");
      speak(reply);
    } catch (err) {
      addMessage("❌ Error fetching AI response. Try again.", "bot");
      console.error(err);
    }
  };

  const handleSend = () => {
    if (!input.trim()) return;
    addMessage(input, "user");
    getGeminiResponse(input);
    setInput("");
  };

  // Voice Input
  const handleVoice = () => {
    if (!("webkitSpeechRecognition" in window)) {
      alert("Voice input not supported in this browser.");
      return;
    }

    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = language === "te" ? "te-IN" : "en-IN";
    recognition.interimResults = false;

    recognition.onstart = () => setListening(true);
    recognition.onend = () => setListening(false);
    recognition.onerror = () => setListening(false);

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      addMessage(transcript, "user");
      getGeminiResponse(transcript);
    };

    recognition.start();
  };
  if(!chatOpen) return null;
  return (
    <div
      style={{
        background: "#f1f8e9",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      <div
        style={{
          width: 400,
          background: "#fff",
          borderRadius: "15px",
          boxShadow: "0 0 10px rgba(0,0,0,0.2)",
          display: "flex",
          flexDirection: "column",
          height: "580px",
        }}
      >
        <div
          style={{
            background: "#2e7d32",
            color: "#fff",
            padding: "10px",
            textAlign: "center",
            fontWeight: "600",
          }}
        >
          🌾 Gemini Farm Chatbot
        </div>

        {/* Language Switch */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "10px",
            background: "#f9f9f9",
            borderBottom: "1px solid #ccc",
          }}
        >
          <span>Language:</span>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            style={{ padding: "4px", borderRadius: "6px" }}
          >
            <option value="en">English</option>
            <option value="te">తెలుగు (Telugu)</option>
          </select>
        </div>

        {/* Chat area */}
        <div
          style={{
            flex: 1,
            padding: "10px",
            overflowY: "auto",
          }}
        >
          {messages.map((m, i) => (
            <div
              key={i}
              style={{
                background: m.sender === "bot" ? "#e8f5e9" : "#cce5ff",
                padding: "8px 10px",
                borderRadius: "10px",
                margin: "6px 0",
                width: "fit-content",
                maxWidth: "80%",
                alignSelf: m.sender === "bot" ? "flex-start" : "flex-end",
              }}
            >
              {m.text}
            </div>
          ))}
        </div>

        {/* Input + mic */}
        <div style={{ display: "flex", borderTop: "1px solid #ccc" }}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              language === "te"
                ? "మీ సందేశాన్ని టైప్ చేయండి..."
                : "Type your message..."
            }
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            style={{
              flex: 1,
              border: "none",
              padding: "10px",
              outline: "none",
            }}
          />
          <button
            onClick={handleVoice}
            style={{
              background: listening ? "#c62828" : "#43a047",
              color: "white",
              border: "none",
              padding: "10px",
              cursor: "pointer",
            }}
          >
            🎤
          </button>
          <button
            onClick={handleSend}
            style={{
              background: "#2e7d32",
              color: "white",
              border: "none",
              padding: "10px 15px",
              cursor: "pointer",
            }}
          >
            ➤
          </button>
        </div>
      </div>
    </div>
  );
}