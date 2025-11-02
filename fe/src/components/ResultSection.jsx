import React, { use } from "react";
import { motion } from "framer-motion";
import { Volume2 } from "lucide-react";
import useStore from "../Store/useStore";

export default function ResultSection({
  t,
  image,
  result,
  loading,
  speak,
  isSpeaking,
  setChatOpen,
}) {
  if (!image) return null;
    const {finalResult} = useStore();
  // 🧠 Extract final result text and structure it
  const finalRes = finalResult || "";
  const [intro, ...rest] = finalRes.split("Cure/Suggestions:");
  const steps = rest.join("").split("\n").filter((line) => line.trim() && line.trim() !== "*");

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-6 bg-white rounded-2xl p-5 shadow-xl border border-[#e4f2e2] mx-5"
    >
      <div className="flex flex-col md:flex-row items-start gap-4">
        {/* 🌿 Image Preview */}
        <div className="md:w-1/2 w-full">
          <div className="relative rounded-xl overflow-hidden">
            <img
              src={image}
              alt="Uploaded crop"
              className="w-full h-48 object-cover rounded-xl"
            />
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 400 400"
              preserveAspectRatio="none"
            >
              <ellipse
                cx="240"
                cy="140"
                rx="60"
                ry="36"
                fill="rgba(255,165,0,0.22)"
              />
              <circle
                cx="120"
                cy="200"
                r="34"
                fill="rgba(255,0,0,0.18)"
              />
            </svg>
          </div>
        </div>

        {/* 📄 Result Info */}
        <div className="md:w-1/2 w-full flex flex-col gap-3">
          <div className="text-lg font-bold text-[#254b2e] flex items-center gap-2">
            {t.resultTitle || "Diagnosis Result"}
            <motion.button
              whileTap={{ scale: 0.95 }}
              animate={isSpeaking ? { scale: [1, 1.08, 1] } : { scale: 1 }}
              transition={{ duration: 0.9, repeat: isSpeaking ? Infinity : 0 }}
              onClick={() => speak(finalRes)}
              className="text-xs px-2 py-1 bg-[#e3f9e5] rounded-full text-[#1f4d2e] w-fit flex items-center gap-1"
            >
              <Volume2 size={14} />
              {isSpeaking ? "Speaking..." : "Listen"}
            </motion.button>
          </div>

          {loading ? (
            <div className="text-sm text-[#6b8a6a] italic">
              {t.analyzing || "Analyzing the image... please wait"}
            </div>
          ) : (
            <>
              {/* Why this is happening */}
              <div className="bg-[#f8fff6] border-l-4 border-[#5aa362] p-3 rounded-md shadow-sm">
                <div className="text-sm font-semibold text-[#355a3b] mb-1">
                  🌿 Why this is happening
                </div>
                <p className="text-sm text-[#2b352c] leading-relaxed whitespace-pre-line">
                  {intro.trim()}
                </p>
              </div>

              {/* Steps to follow */}
              {steps.length > 0 && (
                <div className="mt-3 bg-[#fbfffb] border-l-4 border-[#7ed37a] p-3 rounded-md shadow-sm">
                  <div className="text-sm font-semibold text-[#355a3b] mb-1">
                    🧩 What you can do
                  </div>
                  <ol className="list-decimal list-inside text-sm text-[#333] space-y-1">
                    {steps.map((step, idx) => (
                      <li
                        key={idx}
                        className="bg-[#ffffff] p-2 rounded-lg border border-[#e2f1e2] shadow-sm"
                      >
                        {step.replace("*", "").trim()}
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* 👨‍🌾 Ask Expert */}
      <div className="mt-4 text-center">
        <button
          onClick={() => setChatOpen(true)}
          className="text-sm text-[#1f4d2e] font-semibold hover:underline flex items-center justify-center gap-1"
        >
          💬 {t.ask || "Ask an Expert"}
        </button>
      </div>
    </motion.div>
  );
}