import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  Send,
  X,
  Compass,
  Bot,
  User,
  ArrowRight,
  Flame,
  CheckCircle2,
} from 'lucide-react';
import { Package } from '../types';
import { PACKAGES } from '../data/travelData';

interface Message {
  sender: 'user' | 'assistant';
  text: string;
  recommendedPackageIds?: string[];
}

interface AITravelAssistantProps {
  onSelectPackage: (pkgId: string) => void;
  contextPackage?: Package | null;
}

export const AITravelAssistant: React.FC<AITravelAssistantProps> = ({
  onSelectPackage,
  contextPackage,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'assistant',
      text: contextPackage
        ? `Hello! I am Travelora's AI Concierge. I see you're looking at "${contextPackage.title}". How can I help you customize this experience or compare it with other luxury packages?`
        : 'Hello! I am Travelora’s AI Travel Concierge. Tell me your ideal destination, budget, or travel style (e.g. "Honeymoon under $2,000 for 7 days"), and I will curate the perfect luxury experience for you!',
      recommendedPackageIds: contextPackage ? [contextPackage.id] : ['pkg-dubai-7d', 'pkg-maldives-10d'],
    },
  ]);
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const presetChips = [
    'Honeymoon under $2,000 for 7 days',
    'Family 7 days in Dubai with desert safari',
    'Cultural history tour in Istanbul',
    'Alpine scenery & scenic trains in Switzerland',
  ];

  const handleSend = async (queryText?: string) => {
    const textToSend = queryText || input;
    if (!textToSend.trim()) return;

    const userMsg: Message = { sender: 'user', text: textToSend };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/ai/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userQuery: textToSend,
          contextPackage,
        }),
      });

      const data = await response.json();

      // Find matching package recommendations based on user text keywords
      const matched = PACKAGES.filter((p) => {
        const q = textToSend.toLowerCase();
        return (
          q.includes(p.destinationName.toLowerCase()) ||
          q.includes(p.travelType.toLowerCase()) ||
          (q.includes('honeymoon') && p.travelType === 'Honeymoon') ||
          (q.includes('dubai') && p.destinationName === 'Dubai') ||
          (q.includes('maldives') && p.destinationName === 'Maldives') ||
          (q.includes('istanbul') && p.destinationName.includes('Istanbul'))
        );
      }).map((p) => p.id);

      const assistantMsg: Message = {
        sender: 'assistant',
        text: data.reply || 'I would love to help you plan your travel!',
        recommendedPackageIds: matched.length > 0 ? matched : ['pkg-dubai-7d', 'pkg-maldives-10d'],
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'assistant',
          text: 'I recommend exploring our featured packages in Dubai or the Maldives for an unforgettable vacation experience!',
          recommendedPackageIds: ['pkg-dubai-7d', 'pkg-maldives-10d'],
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Trigger Widget - Positioned on bottom-left to avoid overlap with WhatsApp */}
      <div className="fixed bottom-6 left-6 z-40">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(!isOpen)}
          className="relative group p-4 bg-[#F27D26] hover:bg-[#e06c19] text-white font-bold rounded-full shadow-2xl shadow-[#F27D26]/40 border border-white/20 flex items-center space-x-2 cursor-pointer transition-all"
        >
          <Sparkles className="w-5 h-5 text-white" />
          <span className="hidden sm:inline font-serif text-xs uppercase tracking-widest font-bold">
            AI Concierge
          </span>
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-[#D4B483] rounded-full border-2 border-[#050B18] animate-pulse" />
        </motion.button>
      </div>

      {/* Assistant Drawer / Modal - Opens from bottom-left */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            className="fixed bottom-24 left-4 sm:left-6 z-50 w-[92vw] sm:w-[420px] h-[550px] backdrop-blur-2xl bg-[#050B18]/95 text-white rounded-2xl border border-white/20 shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="p-4 bg-white/5 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-xl bg-[#F27D26]/20 text-[#F27D26] border border-[#F27D26]/30">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-sm text-white flex items-center space-x-1.5">
                    <span>Travelora AI Concierge</span>
                    <Sparkles className="w-3.5 h-3.5 text-[#D4B483]" />
                  </h3>
                  <span className="text-[10px] text-[#F27D26] flex items-center space-x-1 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F27D26] inline-block" />
                    <span>Online & Ready</span>
                  </span>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="p-2 text-white/60 hover:text-white rounded-full hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat History */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] p-3.5 rounded-2xl text-xs leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-amber-500 text-slate-950 font-medium rounded-br-none'
                        : 'bg-slate-900 text-slate-200 border border-slate-800 rounded-bl-none space-y-3'
                    }`}
                  >
                    <p>{msg.text}</p>

                    {/* Recommended Packages Cards in Assistant Chat */}
                    {msg.sender === 'assistant' &&
                      msg.recommendedPackageIds &&
                      msg.recommendedPackageIds.length > 0 && (
                        <div className="space-y-2 pt-2 border-t border-slate-800">
                          <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider block">
                            Recommended Packages:
                          </span>
                          {msg.recommendedPackageIds.map((pkgId) => {
                            const p = PACKAGES.find((item) => item.id === pkgId);
                            if (!p) return null;
                            return (
                              <button
                                key={p.id}
                                onClick={() => {
                                  onSelectPackage(p.id);
                                  setIsOpen(false);
                                }}
                                className="w-full text-left p-2 rounded-xl bg-slate-950 border border-slate-800 hover:border-amber-400 transition-all flex items-center justify-between group cursor-pointer"
                              >
                                <div className="flex items-center space-x-2">
                                  <img
                                    src={p.heroImage}
                                    alt={p.title}
                                    className="w-10 h-10 rounded-lg object-cover"
                                  />
                                  <div>
                                    <h5 className="font-serif font-bold text-[11px] text-white group-hover:text-amber-300 line-clamp-1">
                                      {p.title}
                                    </h5>
                                    <span className="text-[10px] text-amber-400 font-semibold">
                                      ${p.startingPrice} • {p.durationDays} Days
                                    </span>
                                  </div>
                                </div>
                                <ArrowRight className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                              </button>
                            );
                          })}
                        </div>
                      )}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex justify-start">
                  <div className="bg-slate-900 p-3 rounded-2xl border border-slate-800 text-xs text-amber-300 flex items-center space-x-2">
                    <Sparkles className="w-4 h-4 animate-spin text-amber-400" />
                    <span>Curating recommendations for you...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Suggestion Chips */}
            <div className="px-4 py-2 border-t border-slate-800/80 bg-slate-950 flex items-center space-x-2 overflow-x-auto no-scrollbar">
              {presetChips.map((chip, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(chip)}
                  className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-[10px] text-slate-300 hover:text-amber-300 rounded-full border border-slate-800 whitespace-nowrap transition-colors cursor-pointer"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="p-3 bg-slate-900 border-t border-slate-800 flex items-center space-x-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask e.g. Honeymoon in Maldives under $2000..."
                className="flex-1 bg-slate-950 text-xs text-white p-2.5 rounded-xl border border-slate-800 focus:border-amber-400 focus:outline-none placeholder-slate-500"
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                className="p-2.5 bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 rounded-xl font-bold transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
