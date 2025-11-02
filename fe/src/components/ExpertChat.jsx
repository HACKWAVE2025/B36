import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Send, User, Volume2 } from "lucide-react";

export default function ExpertChat({
  chatOpen,
  setChatOpen,
  messages,
  input,
  setInput,
  handleSend,
  handleReadLastExpert,
  isSpeaking,
}) {
  return (
    <AnimatePresence>
      {chatOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="absolute inset-0 bg-white/95 backdrop-blur-sm flex flex-col"
        >
          <div className="flex justify-between items-center px-5 py-3 bg-gradient-to-r from-[#e8f5e9] to-[#f4fce3] border-b">
            <div className="font-semibold text-[#21502f] flex items-center gap-2">
              <User size={18} /> Expert Chat
            </div>
            <button
              onClick={() => setChatOpen(false)}
              className="text-[#5b6b57] font-bold text-lg"
            >
              ×
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                  msg.sender === "user"
                    ? "bg-[#e7fbe7] self-end ml-auto"
                    : "bg-[#fff8e5] text-[#4b5d4a]"
                }`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          <div className="flex items-center p-3 border-t bg-[#f9faf8]">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question..."
              className="flex-1 px-3 py-2 rounded-full border text-sm outline-none"
            />
            <button
              onClick={handleSend}
              className="ml-2 p-2 bg-[#dff0d8] rounded-full"
            >
              <Send size={16} className="text-[#184c2b]" />
            </button>
            <button
              onClick={handleReadLastExpert}
              className="ml-2 p-2 bg-[#e8fce8] rounded-full text-[#1f4d2e]"
            >
              <motion.span
                animate={isSpeaking ? { scale: [1, 1.08, 1] } : { scale: 1 }}
                transition={{ duration: 0.9, repeat: isSpeaking ? Infinity : 0 }}
              >
                <Volume2 size={16} />
              </motion.span>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}