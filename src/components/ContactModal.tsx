import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Send, CheckCircle2, Loader2, AlertCircle, Mail } from "lucide-react";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialType?: "message" | "booking";
}

export default function ContactModal({ isOpen, onClose, initialType = "message" }: ContactModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    niche: "",
    projectType: "ghl-website",
    message: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      handleReset();
    }
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      const response = await fetch("https://formspree.io/f/mvzjvpnn", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          company: formData.company,
          niche: formData.niche,
          projectType: formData.projectType,
          message: formData.message
        })
      });

      setIsSubmitting(false);
      if (response.ok) {
        setIsFinished(true);
      } else {
        const data = await response.json();
        if (data && data.errors) {
          setErrorMsg(data.errors.map((err: any) => err.message).join(", "));
        } else {
          setErrorMsg("There was a problem submitting your form. Please try again.");
        }
      }
    } catch (err) {
      setIsSubmitting(false);
      setErrorMsg("A network error occurred. Please try again.");
    }
  };

  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      niche: "",
      projectType: "ghl-website",
      message: ""
    });
    setIsSubmitting(false);
    setIsFinished(false);
    setErrorMsg(null);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="contact-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/85 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            className="relative w-full max-w-xl bg-[#040507] border border-white/10 rounded-2xl overflow-hidden shadow-[0_30px_70px_rgba(0,0,0,0.95)] z-10 flex flex-col"
          >
            {/* macOS Window Header Title Bar */}
            <div className="flex items-center justify-between px-5 py-3 bg-[#0a0c0f] border-b border-white/5 select-none shrink-0">
              <div className="flex items-center gap-2">
                <div className="flex h-1.5 w-1.5 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-cyan opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-brand-cyan"></span>
                </div>
                <span className="text-[10px] font-mono font-bold tracking-widest text-slate-400 uppercase">
                  Contact_Portal.app
                </span>
              </div>
              
              {/* macOS Traffic Lights */}
              <div className="flex items-center gap-1.5">
                <button 
                  onClick={onClose} 
                  title="Close"
                  className="w-3.5 h-3.5 rounded-full bg-[#ff5f56] hover:bg-[#ff5f56]/80 flex items-center justify-center transition-all duration-150 relative group active:scale-90"
                >
                  <span className="text-[9px] text-[#4c0002] font-extrabold opacity-0 group-hover:opacity-100 transition-opacity absolute leading-none select-none">×</span>
                </button>
                <button 
                  onClick={onClose}
                  title="Minimize"
                  className="w-3.5 h-3.5 rounded-full bg-[#ffbd2e] hover:bg-[#ffbd2e]/80 flex items-center justify-center transition-all duration-150 relative group active:scale-90"
                >
                  <span className="text-[9px] text-[#5c3e00] font-extrabold opacity-0 group-hover:opacity-100 transition-opacity absolute leading-none select-none">-</span>
                </button>
                <button 
                  onClick={onClose}
                  title="Minimize"
                  className="w-3.5 h-3.5 rounded-full bg-[#27c93f] hover:bg-[#27c93f]/80 flex items-center justify-center transition-all duration-150 relative group active:scale-90 cursor-pointer"
                >
                  <span className="text-[9px] text-[#004d02] font-extrabold opacity-0 group-hover:opacity-100 transition-opacity absolute leading-none select-none">+</span>
                </button>
              </div>
            </div>

            {/* Content Body */}
            <div className="p-6 md:p-8 overflow-y-auto max-h-[85vh]">
              {!isFinished ? (
                <div>
                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-white font-sans tracking-tight">
                      Let’s Build a Website That Works Like a System
                    </h3>
                    <p className="text-slate-400 text-xs mt-1.5">
                      Fill out the form below to get in touch. I will reach out to you within 24 hours.
                    </p>
                  </div>

                  {errorMsg && (
                    <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-xs flex items-start gap-2">
                      <AlertCircle size={14} className="shrink-0 mt-0.5" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[9px] font-mono text-slate-400 uppercase tracking-wider mb-1">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full bg-white/[0.02] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan"
                          placeholder="Tony Stark"
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] font-mono text-slate-400 uppercase tracking-wider mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full bg-white/[0.02] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan"
                          placeholder="tony@starkindustries.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[9px] font-mono text-slate-400 uppercase tracking-wider mb-1">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full bg-white/[0.02] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan"
                          placeholder="+1 (555) 000-0000"
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] font-mono text-slate-400 uppercase tracking-wider mb-1">
                          Company Name
                        </label>
                        <input
                          type="text"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          className="w-full bg-white/[0.02] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan"
                          placeholder="Stark Industries"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[9px] font-mono text-slate-400 uppercase tracking-wider mb-1">
                          Industry / Niche
                        </label>
                        <input
                          type="text"
                          value={formData.niche}
                          onChange={(e) => setFormData({ ...formData, niche: e.target.value })}
                          className="w-full bg-white/[0.02] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan"
                          placeholder="Defense & Technology"
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] font-mono text-slate-400 uppercase tracking-wider mb-1">
                          Project Architecture
                        </label>
                        <select
                          value={formData.projectType}
                          onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                          className="w-full bg-[#0a0c0f] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan"
                        >
                          <option value="ghl-website">GHL Website & Funnels</option>
                          <option value="custom-integration">Custom API Integration</option>
                          <option value="automation-pipeline">Workflow Automation Setup</option>
                          <option value="other">Other System Consultation</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[9px] font-mono text-slate-400 uppercase tracking-wider mb-1">
                        Project Description / Message
                      </label>
                      <textarea
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full bg-white/[0.02] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan resize-none"
                        placeholder="Tell me a bit about your business goals..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 bg-gradient-to-r from-brand-cyan via-indigo-500 to-brand-purple text-dark-void font-extrabold text-xs tracking-widest uppercase rounded-xl hover:opacity-95 hover:scale-[1.01] hover:shadow-[0_0_25px_rgba(6,182,212,0.35)] active:scale-[0.99] transition-all duration-250 flex items-center justify-center gap-2 border border-white/10 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 size={13} className="animate-spin shrink-0" />
                          <span>Submitting...</span>
                        </>
                      ) : (
                        <>
                          <Send size={13} className="shrink-0" />
                          <span>Let's Scale Your Business</span>
                        </>
                      )}
                    </button>
                  </form>
                </div>
              ) : (
                <div className="py-12 text-center space-y-6">
                  <div className="w-16 h-16 bg-brand-cyan/10 border border-brand-cyan/30 rounded-full flex items-center justify-center mx-auto text-brand-cyan shadow-[0_0_20px_rgba(6,182,212,0.15)]">
                    <CheckCircle2 size={32} className="animate-bounce" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-lg font-bold text-white">Thank You!</h4>
                    <p className="text-slate-400 text-xs max-w-sm mx-auto leading-relaxed">
                      Your project information has been successfully and securely received. We will review your details and contact you within 24 hours to schedule discovery.
                    </p>
                  </div>
                  <div className="pt-2 flex justify-center gap-3">
                    <button
                      onClick={onClose}
                      className="px-6 py-2.5 bg-brand-cyan/10 border border-brand-cyan/20 hover:bg-brand-cyan/25 text-brand-cyan font-bold text-xs rounded-xl uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Exit Portal
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
