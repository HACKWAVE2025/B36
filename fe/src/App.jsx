import React, { useState } from "react";
import Header from "./components/Header.js";
import UploadSection from "./components/UploadSection.jsx";
import ResultSection from "./components/ResultSection.jsx";
import ExpertChat from "./components/ExpertChat.jsx";
import Footer from "./components/Footer.jsx";
import useStore from "./Store/useStore.js";

export default function App() {
  const [language, setLanguage] = useState("en");
  const [offline, setOffline] = useState(false);
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState({
    cause: "",
    steps: [],
  });

  const {finalResult} = useStore(); 

  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Language text
  const texts = {
    en: {
      title: "Maya 🌿",
      subtitle: "Helping Farmers Detect Crop Diseases Easily",
      uploadCTA: "Upload Crop Image",
      tooltip: "Upload a clear image of the infected leaf.",
      expert: "Ask Expert",
      resultTitle: "Result",
      analyzing: "Analyzing image...",
      cause: "Why this happened:",
      steps: "Steps to cure:",
      ask: "Ask an expert for more advice",
      confidence: "Confidence",
      why: "Why it happened",
      impact: "Impact",
      remedy: "Remedy Steps",
      one: "the detected issue is",
      two: "confidence level is",
      three: "it happened because",
      four: "this may cause",
      five: "to fix this, you should", 
    },
    te: {
      title: "మాయ 🌿",
      subtitle: "రైతులకి పంట వ్యాధులను గుర్తించడానికి సహాయం",
      uploadCTA: "పంట చిత్రం అప్‌లోడ్ చేయండి",
      tooltip: "దయచేసి స్పష్టమైన ఆకు చిత్రాన్ని అప్‌లోడ్ చేయండి.",
      expert: "నిపుణుడిని అడగండి",
      resultTitle: "ఫలితం",
      analyzing: "చిత్రాన్ని విశ్లేషిస్తోంది...",
      cause: "ఇది ఎందుకు జరిగింది:",
      steps: "చికిత్సా చర్యలు:",
      ask: "ఇంకా సలహా కోసం నిపుణుడిని అడగండి",
      confidence: "నమ్మక స్థాయి",
      why: "ఇది ఎందుకు జరిగింది",
      impact: "ప్రభావం",
      remedy: "చికిత్సా చర్యలు",
      one: "గుర్తించిన సమస్య",
      two: "నమ్మక స్థాయి",
      three: "ఇది ఎందుకు జరిగింది",
      four: "ఇది కారణమవుతుంది",
      five: "దీనిని పరిష్కరించడానికి, మీరు చేయాలి",
    },
  };

  const t = texts[language];

  // Upload handler
  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setResult({
          cause: "The crop may have been affected due to high humidity and fungal spores in the soil.",
          steps: [
            "Trim affected leaves to prevent spreading.",
            "Avoid overwatering the plants.",
            "Spray neem oil twice a week.",
            "Ensure proper air flow around the plants.",
          ],
        });
      }, 2500);
    }
  };

  // Voice synthesis
  const speak = (text) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === "te" ? "te-IN" : "en-IN";
      setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  // Expert chat send
  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = { sender: "user", text: input };
    const botReply = {
      sender: "bot",
      text: "Based on your question, apply mild organic fungicide and check again in 3 days.",
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTimeout(() => setMessages((prev) => [...prev, botReply]), 1000);
  };

  // Read last expert message
  const handleReadLastExpert = () => {
    const lastExpert = [...messages].reverse().find((m) => m.sender === "bot");
    if (lastExpert) speak(lastExpert.text);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f4fff4] to-[#fffaf0] flex flex-col">
      <Header
        language={language}
        setLanguage={setLanguage}
        offline={offline}
        t={t}
      />

      {finalResult && finalResult.trim() !== "" ? (
        <ResultSection
          t={t}
          image={image}
          result={result}
          loading={loading}
          speak={speak}
          isSpeaking={isSpeaking}
          setChatOpen={setChatOpen}
        />
      ) : (
        <UploadSection
          t={t}
          language={language}
          setLanguage={setLanguage}
          handleUpload={handleUpload}
          setChatOpen={setChatOpen}
        />
      )}

      <ExpertChat
        chatOpen={chatOpen}
        setChatOpen={setChatOpen}
        messages={messages}
        input={input}
        setInput={setInput}
        handleSend={handleSend}
        handleReadLastExpert={handleReadLastExpert}
        isSpeaking={isSpeaking}
      />
      <Footer />
    </div>
  );
}