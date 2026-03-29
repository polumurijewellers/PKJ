"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Download } from "lucide-react";
import { CHATBOT_DATA } from "@/lib/chatbotData";

interface Message {
  sender: "bot" | "user";
  text: string;
}

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  // Lead Capture State
  const [isLeadCaptured, setIsLeadCaptured] = useState(false);
  const [leadData, setLeadData] = useState({ name: "", email: "", phone: "" });

  const [currentNodeId, setCurrentNodeId] = useState<string>("welcome");
  const [history, setHistory] = useState<Message[]>([
    { sender: "bot", text: CHATBOT_DATA["welcome"].message }
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const currentNode = CHATBOT_DATA[currentNodeId];

  useEffect(() => {
    if (messagesEndRef.current && isLeadCaptured) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [history, isOpen, isLeadCaptured]);

  const handleOptionClick = (label: string, nextId: string) => {
    setHistory((prev) => [...prev, { sender: "user", text: label }]);
    
    setTimeout(() => {
      const nextNode = CHATBOT_DATA[nextId];
      if (nextNode) {
        setHistory((prev) => [...prev, { sender: "bot", text: nextNode.message }]);
        setCurrentNodeId(nextId);
      }
    }, 400);
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
    if (!isOpen && history.length === 1) {
       setCurrentNodeId("welcome");
    }
  };

  const handleExportChat = () => {
    // Generate chat log string
    const chatText = history.map(msg => `[${msg.sender.toUpperCase()}]: ${msg.text}`).join('\n\n');
    const header = `--- PKJ Jewellers Chat Log ---\nName: ${leadData.name}\nEmail: ${leadData.email}\nPhone: ${leadData.phone}\nDate: ${new Date().toLocaleString()}\n-----------------------------\n\n`;
    
    const blob = new Blob([header + chatText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'PKJ_Chat_History.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (leadData.name && leadData.email && leadData.phone) {
      setIsLeadCaptured(true);
    }
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-28 right-8 w-80 sm:w-96 h-[500px] z-[100] bg-background/80 backdrop-blur-2xl border border-foreground/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gold/10 px-6 py-4 flex items-center justify-between border-b border-gold/20">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center">
                  <span className="text-black font-serif font-bold text-sm">PKJ</span>
                </div>
                <div>
                  <h3 className="text-foreground font-serif font-bold text-lg leading-none">PKJ Assistant</h3>
                  <span className="text-[10px] text-green-400 uppercase tracking-widest font-sans">Online</span>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                {isLeadCaptured && (
                  <button onClick={handleExportChat} className="text-foreground/40 hover:text-foreground transition-colors" title="Export Chat History">
                    <Download size={18} />
                  </button>
                )}
                <button onClick={toggleChat} className="text-foreground/60 hover:text-foreground transition-colors" title="Close">
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Body */}
            {!isLeadCaptured ? (
              <div className="flex-1 p-6 space-y-6 overflow-y-auto scrollbar-hide bg-background/40">
                <div className="space-y-2 text-center mt-4">
                  <h3 className="text-3xl font-serif font-bold italic gold-gradient">Welcome</h3>
                  <p className="text-sm text-foreground/70 font-sans px-4">Please provide your details to connect with our concierge network.</p>
                </div>
                <form onSubmit={handleLeadSubmit} className="space-y-4 mt-6">
                  <input 
                    type="text" 
                    required 
                    placeholder="Full Name"
                    value={leadData.name}
                    onChange={(e) => setLeadData({...leadData, name: e.target.value})}
                    className="w-full bg-foreground/5 border border-foreground/10 rounded-lg px-4 py-3 text-sm focus:border-gold outline-none text-foreground transition-colors"
                  />
                  <input 
                    type="email" 
                    required 
                    placeholder="Email Address"
                    value={leadData.email}
                    onChange={(e) => setLeadData({...leadData, email: e.target.value})}
                    className="w-full bg-foreground/5 border border-foreground/10 rounded-lg px-4 py-3 text-sm focus:border-gold outline-none text-foreground transition-colors"
                  />
                  <input 
                    type="tel" 
                    required 
                    placeholder="Phone Number"
                    value={leadData.phone}
                    onChange={(e) => setLeadData({...leadData, phone: e.target.value})}
                    className="w-full bg-foreground/5 border border-foreground/10 rounded-lg px-4 py-3 text-sm focus:border-gold outline-none text-foreground transition-colors"
                  />
                  <div className="pt-2">
                    <button type="submit" className="w-full bg-gold text-black font-bold py-3 rounded-lg uppercase tracking-widest text-xs hover:bg-gold/80 transition-colors shadow-lg shadow-gold/20">
                      Start Chat
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <>
                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4 font-sans scrollbar-hide">
                  {history.map((msg, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed ${
                          msg.sender === "user"
                            ? "bg-gold text-black rounded-tr-sm"
                            : "bg-foreground/5 border border-foreground/10 text-foreground/90 rounded-tl-sm"
                        }`}
                      >
                        {msg.text}
                      </div>
                    </motion.div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>

                {/* Options */}
                {currentNode.options && (
                  <div className="p-4 bg-background/40 border-t border-foreground/5 flex flex-wrap gap-2">
                    {currentNode.options.map((opt, i) => (
                      <motion.button
                        key={i}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleOptionClick(opt.label, opt.nextId)}
                        className="px-4 py-2 bg-gold/10 hover:bg-gold/20 border border-gold/30 rounded-full text-gold text-xs font-sans text-left transition-colors"
                      >
                        {opt.label}
                      </motion.button>
                    ))}
                  </div>
                )}
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      {!isOpen && (
        <motion.button
          onClick={toggleChat}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="fixed bottom-8 right-28 z-[100] w-14 h-14 rounded-full bg-gold focus:outline-none flex items-center justify-center text-black shadow-[0_0_30px_rgba(212,175,55,0.3)] transition-all"
        >
          <MessageCircle size={28} className="fill-black/10" />
        </motion.button>
      )}
    </>
  );
};

export default Chatbot;
