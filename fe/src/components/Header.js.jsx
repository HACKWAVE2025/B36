import React from "react";
import { WifiOff, CloudRain } from "lucide-react";
import { motion } from "framer-motion";

export default function Header({ language, setLanguage, offline, t }) {
  return (
    <div className="flex items-center justify-between px-5 py-4 bg-gradient-to-r from-[#e9f8e2] to-[#fcf5d4]">
      <div>
        <motion.h1
          initial={{ x: -10, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="text-3xl font-extrabold text-[#2f4a27] drop-shadow-sm"
        >
          {t.title}
        </motion.h1>
        <p className="text-xs text-[#4a5a43]">{t.subtitle}</p>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 bg-[#f7f5ef] px-2 py-1 rounded-full shadow-sm">
          <button
            onClick={() => setLanguage("en")}
            className={`px-3 py-1 rounded-full text-sm font-medium ${
              language === "en"
                ? "bg-[#dff0d8] text-[#1f4d2e]"
                : "text-[#5b6b57]"
            }`}
          >
            EN
          </button>
          <button
            onClick={() => setLanguage("te")}
            className={`px-3 py-1 rounded-full text-sm font-medium ${
              language === "te"
                ? "bg-[#dff0d8] text-[#1f4d2e]"
                : "text-[#5b6b57]"
            }`}
          >
            తెలుగు
          </button>
        </div>
        <div className="text-xs text-[#5b6b57] flex items-center gap-1">
          {offline ? (
            <>
              <WifiOff size={14} /> <span>Offline</span>
            </>
          ) : (
            <>
              <CloudRain size={14} /> <span>Online</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}