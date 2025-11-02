// import React, { useState } from "react";
// import ExpertChat from "./ExpertChat";
// import { askGemini } from "./geminiService";

// import { GoogleGenerativeAI } from "@google/generative-ai";


// export default function ExpertChatWrapper() {
//     const API_KEY = "AIzaSyA590wqcv4IQD6xIHUYe3k_er4gGwDoPAQ";
//     const genAI = new GoogleGenerativeAI(API_KEY);
    
//     async function askGemini(prompt) {
//       try {
//         const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
//         const result = await model.generateContent(prompt);
//         return result.response.text();
//       } catch (error) {
//         console.error("Gemini Error:", error);
//         return "Sorry, I couldn't process that request.",;
//       }
//     }
//   const [chatOpen, setChatOpen] = useState(false);
//   const [messages, setMessages] = useState([]);
//   const [input, setInput] = useState("");
//   const [isSpeaking, setIsSpeaking] = useState(false);

//   const handleSend = async () => {
//     if (!input.trim()) return;

//     const userMessage = { text: input, sender: "user" };
//     setMessages((prev) => [...prev, userMessage]);
//     setInput("");

//     // Get Gemini Response
//     const reply = await askGemini(input);

//     const botMessage = { text: reply, sender: "bot" };
//     setMessages((prev) => [...prev, botMessage]);
//   };

//   const handleReadLastExpert = () => {
//     const lastBotMessage = messages.filter((m) => m.sender === "bot").pop();
//     if (!lastBotMessage) return;

//     const utter = new SpeechSynthesisUtterance(lastBotMessage.text);
//     setIsSpeaking(true);
//     utter.onend = () => setIsSpeaking(false);
//     window.speechSynthesis.speak(utter);
//   };

//   return (
//     <ExpertChat
//       chatOpen={chatOpen}
//       setChatOpen={setChatOpen}
//       messages={messages}
//       input={input}
//       setInput={setInput}
//       handleSend={handleSend}
//       handleReadLastExpert={handleReadLastExpert}
//       isSpeaking={isSpeaking}
//     />
//   );
// }