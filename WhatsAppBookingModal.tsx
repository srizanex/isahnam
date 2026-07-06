import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Phone, User, Calendar, ArrowRight, ShieldCheck, MessageSquare, Sparkles } from 'lucide-react';

interface WhatsAppBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  planName?: string;
  actionContext?: string;
}

export default function WhatsAppBookingModal({
  isOpen,
  onClose,
  planName = 'Isahnam Pro Suite',
  actionContext = 'Consultation & Demo'
}: WhatsAppBookingModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [isRedirecting, setIsRedirecting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setName('');
      setPhone('');
      setError('');
      setIsRedirecting(false);
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!phone.trim() || phone.length < 10) {
      setError('Please enter a valid phone number (minimum 10 digits).');
      return;
    }

    setIsRedirecting(true);

    // Securely and transparently format message for WhatsApp redirection
    const targetWhatsAppNumber = '916203968940';
    const message = `Hello Isahnam! 🌌 I want to proceed with: *${actionContext}* (${planName}).\n\n👤 *Name:* ${name.trim()}\n📞 *Phone Number:* ${phone.trim()}\n\nPlease connect me with an expert to set up my deployment!`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${targetWhatsAppNumber}?text=${encodedMessage}`;

    // Redirect the user transparently to WhatsApp so they remain in complete control
    setTimeout(() => {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      setIsRedirecting(false);
      onClose();
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Card - Flutter/Shining Modern Aesthetics */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-md p-[1.5px] bg-gradient-to-tr from-blue-500 via-indigo-500 to-purple-600 rounded-2xl shadow-[0_0_50px_rgba(99,102,241,0.3)] overflow-hidden z-10"
          >
            <div className="relative rounded-[15px] bg-zinc-950 p-6 md:p-8 flex flex-col justify-between overflow-hidden">
              
              {/* Internal Shining Glow Layer */}
              <div className="absolute top-0 right-0 w-[150px] h-[150px] bg-indigo-500/10 blur-[50px] pointer-events-none rounded-full" />
              
              {/* Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center p-[1px]">
                    <div className="w-full h-full rounded-[10px] bg-zinc-950 flex items-center justify-center">
                      <Sparkles className="w-4 h-4 text-indigo-400" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-sans font-bold text-base text-white tracking-tight">Book Live Consultation</h3>
                    <p className="text-[10px] font-mono text-indigo-400 tracking-wider uppercase">{actionContext}</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4 text-zinc-400 hover:text-white" />
                </button>
              </div>

              {/* Status Indicator / Selected Context info */}
              <div className="bg-white/5 border border-white/5 rounded-xl p-3 mb-6 text-xs text-zinc-300 flex items-center gap-3">
                <Calendar className="w-4 h-4 text-purple-400 shrink-0" />
                <div>
                  <span className="font-semibold text-white block">Selected Stream:</span>
                  <span className="text-[11px] text-zinc-400">{planName}</span>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name field */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] uppercase tracking-widest font-bold text-zinc-400">Full Name</label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500">
                      <User className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Suraj Bharti"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      disabled={isRedirecting}
                      className="w-full bg-zinc-900/60 border border-white/10 focus:border-indigo-500 rounded-xl pl-10 pr-4 py-3 text-xs text-white placeholder-zinc-600 focus:outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Phone field */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] uppercase tracking-widest font-bold text-zinc-400">WhatsApp Contact Number</label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500">
                      <Phone className="w-4 h-4" />
                    </span>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +91 62039 68940"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      disabled={isRedirecting}
                      className="w-full bg-zinc-900/60 border border-white/10 focus:border-indigo-500 rounded-xl pl-10 pr-4 py-3 text-xs text-white placeholder-zinc-600 focus:outline-none transition-all font-mono"
                    />
                  </div>
                </div>

                {/* Error Box */}
                {error && (
                  <p className="text-[11px] font-semibold text-red-400 mt-2 bg-red-500/10 border border-red-500/20 px-3 py-2 rounded-lg">
                    ⚠️ {error}
                  </p>
                )}

                {/* Privacy and Trust Assurance */}
                <div className="flex items-start gap-2 pt-2 text-[10px] text-zinc-500">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                  <p>
                    Your contact information is only used to connect you with our authorized team. Transmission is secured with end-to-end WhatsApp Encryption.
                  </p>
                </div>

                {/* Actions */}
                <div className="pt-4 flex gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    disabled={isRedirecting}
                    className="flex-1 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl py-3 text-xs font-bold text-zinc-400 hover:text-white transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isRedirecting}
                    className="flex-[1.5] relative group bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white rounded-xl py-3 px-4 text-xs font-black uppercase tracking-wider shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    {isRedirecting ? (
                      <span className="flex items-center gap-2">
                        <MessageSquare className="w-3.5 h-3.5 animate-pulse" /> Connecting...
                      </span>
                    ) : (
                      <>
                        Connect via WhatsApp <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
                </div>
              </form>

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
