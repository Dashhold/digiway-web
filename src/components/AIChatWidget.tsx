"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, X, Send, Sparkles, RotateCcw } from "lucide-react";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  id: string;
}

const SUGGESTIONS = [
  "What is the Payment Gateway?",
  "How do UPI Collections work?",
  "Tell me about Bulk Payouts",
  "How do I contact sales?",
];

const WELCOME_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi, I'm Digi 👋 I can answer questions about Digiway's payment solutions — payouts, collections, invoicing, and more. What would you like to know?",
};

function createId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export default function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasOpenedOnce, setHasOpenedOnce] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const panelId = "digiway-ai-chat-panel";

  // Auto-scroll to the latest message.
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
    }
  }, [messages, isTyping]);

  // Focus the input whenever the panel opens.
  useEffect(() => {
    if (isOpen) {
      setHasOpenedOnce(true);
      const t = setTimeout(() => inputRef.current?.focus(), 250);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  // Close on Escape.
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) setIsOpen(false);
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [isOpen]);

  const sendMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || isTyping) return;

      setError(null);
      const userMessage: ChatMessage = { id: createId(), role: "user", content: trimmed };
      const nextMessages = [...messages, userMessage];
      setMessages(nextMessages);
      setInput("");
      setIsTyping(true);

      try {
        const history = nextMessages
          .filter((m) => m.id !== "welcome")
          .slice(-12)
          .map((m) => ({ role: m.role, content: m.content }));

        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: trimmed, history }),
        });

        if (!res.ok) {
          throw new Error("Request failed");
        }

        const data = await res.json();
        setMessages((prev) => [
          ...prev,
          { id: createId(), role: "assistant", content: data.reply || "Sorry, I couldn't process that. Please try again." },
        ]);
      } catch {
        setError("I'm having trouble connecting right now. Please try again in a moment.");
      } finally {
        setIsTyping(false);
      }
    },
    [messages, isTyping]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const resetChat = () => {
    setMessages([WELCOME_MESSAGE]);
    setError(null);
  };

  return (
    <>
      {/* Floating Launcher Button */}
      <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-[200] flex flex-col items-end gap-3">
        <AnimatePresence>
          {!isOpen && !hasOpenedOnce && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ delay: 1.2, duration: 0.3 }}
              className="hidden sm:flex items-center gap-2 bg-white text-[#0B2A78] text-[12.5px] font-semibold px-4 py-2.5 rounded-2xl shadow-[0_8px_30px_rgba(11,42,120,0.15)] border border-gray-100"
            >
              👋 Need help? Chat with Digi
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          aria-expanded={isOpen}
          aria-controls={panelId}
          aria-label={isOpen ? "Close AI chat" : "Open AI chat with Digi"}
          className="relative w-14 h-14 sm:w-[60px] sm:h-[60px] rounded-full bg-gradient-to-br from-[#10B981] to-[#059669] shadow-[0_10px_35px_rgba(16,185,129,0.45)] flex items-center justify-center text-white focus:outline-none focus:ring-4 focus:ring-[#10B981]/30"
        >
          <AnimatePresence mode="wait" initial={false}>
            {isOpen ? (
              <motion.span
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X className="w-6 h-6" strokeWidth={2.4} />
              </motion.span>
            ) : (
              <motion.span
                key="chat"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <MessageCircle className="w-6 h-6" strokeWidth={2.2} />
              </motion.span>
            )}
          </AnimatePresence>
          {!isOpen && (
            <span className="absolute top-0 right-0 w-3 h-3 rounded-full bg-[#10B981] border-2 border-white">
              <span className="absolute inset-0 rounded-full bg-[#10B981] animate-ping" />
            </span>
          )}
        </motion.button>
      </div>

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id={panelId}
            role="dialog"
            aria-modal="false"
            aria-label="Chat with Digiway assistant"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed z-[200] bottom-[calc(5rem+1rem)] right-3 left-3 sm:left-auto sm:right-6 sm:bottom-24 w-auto sm:w-[380px] h-[70vh] sm:h-[560px] max-h-[calc(100vh-7rem)] bg-white rounded-3xl shadow-[0_20px_60px_rgba(11,42,120,0.25)] border border-gray-100 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3.5 bg-gradient-to-r from-[#0B2A78] to-[#1e3a8a] flex-shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-[#10B981]" strokeWidth={2.2} />
                </div>
                <div>
                  <div className="text-[13.5px] font-bold text-white leading-tight">Digi · AI Assistant</div>
                  <div className="text-[11px] text-white/60 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                    Online now
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={resetChat}
                  aria-label="Reset conversation"
                  title="Reset conversation"
                  className="p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close chat"
                  className="p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-[#f9fafb] scrollbar-hide">
              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-[13px] leading-relaxed whitespace-pre-wrap ${
                      m.role === "user"
                        ? "bg-[#0B2A78] text-white rounded-br-md"
                        : "bg-white text-[#111827] border border-gray-100 shadow-sm rounded-bl-md"
                    }`}
                  >
                    {m.content}
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                  <div className="bg-white border border-gray-100 shadow-sm rounded-2xl rounded-bl-md px-4 py-3 flex items-center gap-1.5">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        className="w-1.5 h-1.5 rounded-full bg-gray-400"
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
                      />
                    ))}
                  </div>
                </motion.div>
              )}

              {error && (
                <div className="text-[12px] text-red-500 text-center py-1">{error}</div>
              )}

              {/* Quick suggestions — only show near the start of the conversation */}
              {messages.length <= 1 && !isTyping && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => sendMessage(s)}
                      className="text-[11.5px] font-medium text-[#0B2A78] bg-white border border-gray-200 rounded-full px-3 py-1.5 hover:border-[#10B981]/50 hover:text-[#059669] transition-colors"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Input */}
            <form onSubmit={handleSubmit} className="flex-shrink-0 border-t border-gray-100 bg-white p-3">
              <div className="flex items-end gap-2">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about payments, payouts, invoicing…"
                  rows={1}
                  maxLength={2000}
                  aria-label="Type your message"
                  className="flex-1 resize-none max-h-24 text-[13px] leading-relaxed px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#10B981]/40 focus:border-[#10B981]/50 placeholder:text-gray-400"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  aria-label="Send message"
                  className="w-10 h-10 flex-shrink-0 rounded-xl bg-[#10B981] text-white flex items-center justify-center hover:bg-[#059669] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Send className="w-4 h-4" strokeWidth={2.3} />
                </button>
              </div>
              <div className="text-[10px] text-gray-400 text-center mt-2">
                Digi can make mistakes. Verify important information.
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
