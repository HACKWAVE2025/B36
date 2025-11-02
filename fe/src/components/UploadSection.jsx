import React, { useEffect, useState } from "react";
import { Upload, User, Image as ImageIcon, X } from "lucide-react";
import useStore from "../Store/useStore";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { Riple } from "react-loading-indicators";

export default function UploadSection({ t, setChatOpen ,language}) {
  const [uploadedFile, setUploadedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [currFinal, setCurrFinal] = useState(null); // ✅ keep as object
  const { getLocation, baseUrl, setFinalResult } = useStore();
  const [loading, setLoading] = useState(false);

  const API_KEY = "AIzaSyA590wqcv4IQD6xIHUYe3k_er4gGwDoPAQ";
  const genAI = new GoogleGenerativeAI(API_KEY);
  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

  const translateResult = async (result, targetLang) => {
    setLoading(true);
  try {
    const prompt = `
      Translate the following JSON object values into ${targetLang}.
      Keep the JSON structure identical.

      JSON:
      ${JSON.stringify(result)}
    `;

    const response = await model.generateContent(prompt);
    const translatedText = response.response.text();
    console.log("Raw Translated Text:", translatedText);

    // Sometimes Gemini returns code blocks — clean them
    const cleaned = translatedText.replace(/```json|```/g, "").trim();
    const translated = JSON.parse(cleaned);

    setCurrFinal(translated); // ✅ update state
    console.log("Translated Result:", translated);
    setLoading(false);
  } catch (err) {
    console.error("Translation error:", err);
  }
};

  useEffect(() => {
  if (currFinal && language) {
    translateResult(currFinal, language);
  }
}, [language]);

  function speak(text) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = `${language}-IN`;
    utterance.rate = 1;        
    utterance.pitch = 1;       
    speechSynthesis.speak(utterance);
  }
  function handleStop() {
    speechSynthesis.cancel();
  }
  
  const handleSpeak = () => {
    let speechText = "";

    if (currFinal.title)
      speechText += `${t.one} ${currFinal.title}. `;

    if (currFinal.confidence)
      speechText += `${t.two} ${currFinal.confidence}. `;

    if (currFinal.why_it_happened?.length)
      speechText += `${t.three} ${currFinal.why_it_happened.join(", ")}. `;

    if (currFinal.impact?.length)
      speechText += `${t.four} ${currFinal.impact.join(", ")}. `;

    if (currFinal.remedy_steps?.length)
      speechText += `${t.five} ${currFinal.remedy_steps.join(", ")}. `;

    speak(speechText);
  };

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;


    const reader = new FileReader();
    setLoading(true);
    reader.onloadend = async () => {
      const base64Image = reader.result.split(",")[1];
      setUploadedFile(file);
      setPreviewUrl(reader.result);

      try {
        const loc = await getLocation();
        const lat = loc?.latitude || null;
        const lon = loc?.longitude || null;
        console.log("📍 Location acquired. Lat:", lat, "Lon:", lon);

        // 🚀 Upload
        const res = await fetch(`${baseUrl}/upload`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ lat, lon, image: [base64Image] }),
        });

        const data = await res.json();

        // Backend returns a JSON object with title, description, points, finalResult
        setCurrFinal(data.finalRes);
        console.log("✅ Image uploaded successfully:", data);
        setLoading(false);
      } catch (err) {
        console.error("❌ Upload failed:", err);
      }
    };

    reader.readAsDataURL(file);
  };

  const handleRemove = () => {
    setUploadedFile(null);
    setPreviewUrl(null);
    setCurrFinal(null);
  };

  // ✅ UI starts
  return (
    <div className="px-5 py-6">
      {loading ? (
        <div className="flex flex-col items-center justify-center py-10">
          <Riple color="#32cd32" size="medium" text="Analyzing..." textColor="#166534" />
        </div>
      ) : currFinal ? (
        <>
          <div className="relative w-48 h-48 rounded-2xl overflow-hidden shadow-lg border border-[#d2e9d5]">
            <img
              src={previewUrl}
              alt="Preview"
              className="w-full h-full object-cover"
            />
            <button
              onClick={handleRemove}
              className="absolute top-2 right-2 bg-white rounded-full p-1 shadow hover:bg-red-100 transition"
            >
              <X size={16} className="text-red-500" />
            </button>
          </div>

          <div className="relative p-5 bg-green-50 border border-green-200 rounded-xl shadow-sm space-y-3 mt-4">
            {/* 🔊 Speak / Stop icons in top-right corner */}
            <div className="absolute top-3 right-3 flex gap-2">
              <button
                onClick={handleSpeak}
                className="bg-white p-2 rounded-full shadow hover:bg-green-100 transition"
                title="Speak"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-green-700"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M11 5l6 7-6 7V5z"
                  />
                </svg>
              </button>

              <button
                onClick={handleStop}
                className="bg-white p-2 rounded-full shadow hover:bg-red-100 transition"
                title="Stop"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-red-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <rect x="9" y="9" width="6" height="6" strokeWidth="2" stroke="currentColor" />
                </svg>
              </button>
            </div>

            {/* Title */}
            <h2 className="text-xl font-bold text-green-800">{currFinal.title}</h2>

            {/* Confidence */}
            {currFinal.confidence && (
              <p className="text-sm text-green-700 font-medium">
                {t.confidence}: <span className="font-semibold">{currFinal.confidence}</span>
              </p>
            )}

            {/* Why it happened */}
            {currFinal.why_it_happened?.length > 0 && (
              <div>
                <h3 className="text-green-900 font-semibold mt-3">{t.why}:</h3>
                <ul className="list-disc list-inside text-green-700 text-sm space-y-1">
                  {currFinal.why_it_happened.map((reason, i) => (
                    <li key={i}>{reason}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Impact */}
            {currFinal.impact?.length > 0 && (
              <div>
                <h3 className="text-green-900 font-semibold mt-3">{t.impact}:</h3>
                <ul className="list-disc list-inside text-green-700 text-sm space-y-1">
                  {currFinal.impact.map((imp, i) => (
                    <li key={i}>{imp}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Remedy Steps */}
            {currFinal.remedy_steps?.length > 0 && (
              <div>
                <h3 className="text-green-900 font-semibold mt-3">{t.remedy}:</h3>
                <ul className="list-disc list-inside text-green-700 text-sm space-y-1">
                  {currFinal.remedy_steps.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </>
      ) : (
        <div className="rounded-2xl p-4 bg-gradient-to-b from-[#fcfff8] to-[#f4ffee] border border-[#e6f3e9] shadow-inner flex flex-col items-center gap-4 transition-all duration-300 hover:shadow-lg">
          {/* Upload Circle */}
          {!previewUrl ? (
            <div className="w-36 h-36 rounded-full bg-white flex items-center justify-center shadow-lg ring-1 ring-black/4 hover:scale-105 transition-transform duration-200">
              <label className="cursor-pointer flex flex-col items-center justify-center w-full h-full p-4">
                <Upload size={48} className="text-[#348a4c]" />
                <span className="mt-2 text-sm font-semibold text-[#2a492d]">
                  {t?.uploadCTA || "Upload Image"}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleUpload}
                />
              </label>
            </div>
          ) : (
            <div className="relative w-48 h-48 rounded-2xl overflow-hidden shadow-lg border border-[#d2e9d5]">
              <img
                src={previewUrl}
                alt="Preview"
                className="w-full h-full object-cover"
              />
              <button
                onClick={handleRemove}
                className="absolute top-2 right-2 bg-white rounded-full p-1 shadow hover:bg-red-100 transition"
              >
                <X size={16} className="text-red-500" />
              </button>
            </div>
          )}

          {/* Tooltip or filename */}
          {!uploadedFile ? (
            <p className="text-xs text-[#4a5a43] text-center italic">
              {t?.tooltip || "Upload a clear image of the crop leaf"}
            </p>
          ) : (
            <div className="text-center text-sm text-[#2a492d] mt-2">
              <p className="font-medium">{uploadedFile.name}</p>
              <p className="text-xs italic text-[#4a5a43]">Stored for analysis</p>
            </div>
          )}

          {/* Chat button */}
          <button
            onClick={() => setChatOpen(true)}
            className="px-6 py-3 rounded-full bg-[#e8fce8] text-[#1f4d2e] font-semibold shadow hover:shadow-md transition-all flex items-center gap-2"
          >
            <User size={18} />
            {t?.expert || "Ask Expert"}
          </button>

          {/* Optional Preview Footer */}
          {uploadedFile && (
            <div className="flex flex-col items-center gap-2 mt-3">
              <ImageIcon size={20} className="text-[#3c7f49]" />
              <p className="text-xs text-[#4a5a43] italic">
                Image stored locally for detection
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}