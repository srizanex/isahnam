import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Send, X, Bot, Sparkles, AlertCircle, RefreshCw, SendHorizontal } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export default function AIChatBox() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: "Hello! I'm your Isahnam Cosmic Assistant. 🌌✨\n\nAsk me anything about our enterprise digital suites (Finance, Banking, School ERP, or GenAI workflows) or try out our live Sandbox Simulator! How can I help you today?",
      timestamp: new Date(),
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const suggestionChips = [
    { label: '🏦 Banking App Demo', text: 'How does the Isahnam Banking solution work and what security features does it have?' },
    { label: '📊 Isahnam Finance', text: 'Tell me about the real-time billing and automated tax filing features in Isahnam Finance.' },
    { label: '⚡ Sandbox Console', text: 'What is the Isahnam Sandbox Console and how do I use it?' },
    { label: '💎 Subscription Plans', text: 'Which subscription plans are available for Isahnam Enterprise suites?' }
  ];

  // Scroll to bottom on new messages
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 300);
    }
    scrollToBottom();
  }, [isOpen, messages]);

  useEffect(() => {
    scrollToBottom();
  }, [isLoading]);

  // Handle message send
  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    setError(null);
    const userMessage: Message = {
      id: Math.random().toString(36).substring(7),
      role: 'user',
      content: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      // Build full conversation payload for context-rich generation
      const conversationPayload = [...messages, userMessage].map(m => ({
        role: m.role,
        content: m.content
      }));

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ messages: conversationPayload })
      });

      if (!response.ok) {
        throw new Error('Cosmic communication interrupted. Please check connection.');
      }

      const data = await response.json();
      
      const assistantMessage: Message = {
        id: Math.random().toString(36).substring(7),
        role: 'assistant',
        content: data.content,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend(inputValue);
    }
  };

  // Helper to format text with standard basic markdown elements safely
  const formatMessageText = (text: string) => {
    return text.split('\n').map((line, idx) => {
      // Simple code block detection or highlight
      if (line.startsWith('```')) {
        return null; // Skip code fences
      }
      
      // Inline bold format (**text**)
      let parts = line.split(/\*\*(.*?)\*\*/g);
      return (
        <p key={idx} className="min-h-[1.2rem] leading-relaxed">
          {parts.map((part, i) => (
            i % 2 === 1 ? <strong key={i} className="text-white font-semibold">{part}</strong> : part
          ))}
        </p>
      );
    });
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <motion.button
          id="isahnam-ai-chat-trigger"
          onClick={() => setIsOpen(!isOpen)}
          className="relative group w-14 h-14 rounded-full p-[1.5px] bg-gradient-to-tr from-blue-500 via-indigo-500 to-purple-600 shadow-[0_0_25px_rgba(99,102,241,0.5)] hover:shadow-[0_0_35px_rgba(99,102,241,0.75)] transition-all duration-300 flex items-center justify-center cursor-pointer overflow-hidden"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
        >
          {/* Pulsing Backlight */}
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-purple-600 opacity-0 group-hover:opacity-40 transition-opacity duration-300 animate-pulse" />
          
          <div className="w-full h-full rounded-full bg-zinc-950 flex items-center justify-center relative">
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.div
                  key="close-icon"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="w-6 h-6 text-white" />
                </motion.div>
              ) : (
                <motion.div
                  key="chat-icon"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center justify-center"
                >
                  <Sparkles className="w-6 h-6 text-indigo-400 absolute animate-pulse opacity-70" />
                  <MessageSquare className="w-6 h-6 text-white relative" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.button>
      </div>

      {/* Floating Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="isahnam-ai-chat-panel"
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ type: 'spring', damping: 20, stiffness: 200 }}
            className="fixed bottom-24 right-6 w-[420px] max-w-[calc(100vw-2rem)] h-[600px] max-h-[80vh] flex flex-col z-50 rounded-2xl p-[1.5px] bg-gradient-to-tr from-blue-500 via-indigo-500 to-purple-600 shadow-[0_15px_60px_rgba(99,102,241,0.35)] overflow-hidden"
          >
            <div className="w-full h-full rounded-[15px] bg-zinc-950/98 backdrop-blur-2xl flex flex-col overflow-hidden relative">
              {/* Top Banner Accent */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500" />

              {/* Chat Header */}
              <div className="p-4 border-b border-white/10 flex items-center justify-between bg-zinc-900/40">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 p-[1px] flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.3)]">
                    <div className="w-full h-full rounded-[11px] bg-zinc-950 flex items-center justify-center">
                      <Bot className="w-5 h-5 text-indigo-400" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-sans font-bold text-sm tracking-wide text-white flex items-center gap-1.5">
                      Cosmic AI Assistant
                      <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                    </h3>
                    <p className="text-[10px] text-zinc-400 font-mono tracking-wider uppercase">Powered by Gemini 3.5</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer group"
                >
                  <X className="w-4 h-4 text-zinc-400 group-hover:text-white transition-colors" />
                </button>
              </div>

              {/* Messages Thread */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-track-zinc-900 scrollbar-thumb-zinc-700">
                {messages.map((message) => {
                  const isUser = message.role === 'user';
                  return (
                    <div
                      key={message.id}
                      className={`flex gap-2.5 ${isUser ? 'justify-end' : 'justify-start'}`}
                    >
                      {/* Avatar */}
                      {!isUser && (
                        <div className="w-7 h-7 rounded-lg bg-zinc-900 border border-white/15 flex items-center justify-center shrink-0">
                          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                        </div>
                      )}

                      <div
                        className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-xs ${
                          isUser
                            ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium rounded-tr-none shadow-[0_4px_15px_rgba(99,102,241,0.2)]'
                            : 'bg-white/5 border border-white/10 text-zinc-200 rounded-tl-none font-sans'
                        }`}
                      >
                        <div className="space-y-1">
                          {formatMessageText(message.content)}
                        </div>
                        <span className="block text-[8px] text-zinc-500 mt-1.5 text-right font-mono">
                          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    </div>
                  );
                })}

                {/* Error Banner */}
                {error && (
                  <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="font-semibold">Transmission Failed</p>
                      <p className="text-[10px] text-red-400/80 mt-0.5">{error}</p>
                      <button
                        onClick={() => handleSend(messages[messages.length - 1]?.content || '')}
                        className="mt-2 flex items-center gap-1 text-[10px] font-bold text-red-300 hover:text-white uppercase tracking-wider"
                      >
                        <RefreshCw className="w-3 h-3" /> Retry send
                      </button>
                    </div>
                  </div>
                )}

                {/* Typing Indicator */}
                {isLoading && (
                  <div className="flex gap-2.5 justify-start items-center">
                    <div className="w-7 h-7 rounded-lg bg-zinc-900 border border-white/15 flex items-center justify-center shrink-0">
                      <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
                    </div>
                    <div className="bg-white/5 border border-white/10 text-zinc-400 rounded-2xl rounded-tl-none px-4 py-3 text-xs flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce [animation-delay:-0.3s]" />
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce [animation-delay:-0.15s]" />
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" />
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Suggestion Chips */}
              {messages.length === 1 && !isLoading && (
                <div className="px-4 pb-2 pt-1 border-t border-white/5">
                  <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-mono font-bold mb-2">Suggested Topics</p>
                  <div className="flex flex-wrap gap-2">
                    {suggestionChips.map((chip, index) => (
                      <button
                        key={index}
                        onClick={() => handleSend(chip.text)}
                        className="text-[10px] text-zinc-300 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-indigo-500/50 rounded-lg px-2.5 py-1.5 transition-all text-left duration-200 cursor-pointer"
                      >
                        {chip.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Chat Input Footer */}
              <div className="p-4 border-t border-white/10 bg-zinc-900/60 flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyPress}
                  placeholder="Ask Cosmic AI..."
                  disabled={isLoading}
                  className="flex-1 bg-zinc-950 border border-white/10 focus:border-indigo-500/60 rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/40 transition-all disabled:opacity-50"
                />
                <button
                  onClick={() => handleSend(inputValue)}
                  disabled={!inputValue.trim() || isLoading}
                  className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 text-white flex items-center justify-center shadow-lg hover:shadow-[0_0_15px_rgba(99,102,241,0.4)] transition-all disabled:opacity-40 disabled:hover:shadow-none cursor-pointer group shrink-0"
                >
                  <SendHorizontal className="w-4 h-4 group-hover:translate-x-[1px] group-hover:-translate-y-[1px] transition-transform duration-200" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
