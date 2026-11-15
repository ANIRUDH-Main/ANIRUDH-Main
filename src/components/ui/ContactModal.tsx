import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, MapPin, Copy, Check, Linkedin, Github } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-md rounded-2xl bg-[#19191b] border border-white/[0.08] p-6 text-[#ededed] shadow-2xl z-10"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 p-1.5 rounded-lg bg-[#232325] hover:bg-[#2c2c30] text-[#a1a1a6] hover:text-[#ededed] transition-colors border border-white/[0.06] cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="text-xs font-mono uppercase tracking-wider text-[#85858b]">
              Contact
            </span>
            <h3 className="text-xl font-medium tracking-tight mt-1 mb-1 text-[#ededed]">
              Get in touch
            </h3>
            <p className="text-sm text-[#a1a1a6] mb-5">
              Available for full-stack and AI engineering roles, collaborations, and technical discussions.
            </p>

            <div className="space-y-2.5">
              {/* Email */}
              <div className="flex items-center justify-between p-3 rounded-lg bg-[#232325] border border-white/[0.06]">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="w-4 h-4 text-[#85858b] flex-shrink-0" />
                  <div className="truncate">
                    <span className="text-[11px] text-[#85858b] block font-mono">Email</span>
                    <a
                      href="mailto:anirudhkumar2004@gmail.com"
                      className="text-sm font-medium hover:underline text-[#ededed] truncate block"
                    >
                      anirudhkumar2004@gmail.com
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => copyToClipboard('anirudhkumar2004@gmail.com', 'email')}
                  className="p-1.5 rounded-md hover:bg-[#2e2e34] text-xs text-[#a1a1a6] hover:text-[#ededed] transition-colors flex-shrink-0 ml-2 cursor-pointer"
                  title="Copy email"
                >
                  {copied === 'email' ? <Check className="w-3.5 h-3.5 text-[#4cc38a]" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              {/* Location */}
              <div className="flex items-center gap-3 p-3 rounded-lg bg-[#232325] border border-white/[0.06]">
                <MapPin className="w-4 h-4 text-[#85858b] flex-shrink-0" />
                <div>
                  <span className="text-[11px] text-[#85858b] block font-mono">Location</span>
                  <span className="text-sm font-medium text-[#ededed]">New Delhi, India</span>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-2.5 mt-5 pt-4 border-t border-white/[0.08]">
              <a
                href="https://linkedin.com/in/anirudh-chaurasia"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2 px-3 rounded-lg bg-[#232325] hover:bg-[#2b2b2f] border border-white/[0.06] flex items-center justify-center gap-2 text-xs sm:text-sm font-medium text-[#ededed] transition-colors"
              >
                <Linkedin className="w-4 h-4 text-[#a1a1a6]" />
                <span>LinkedIn</span>
              </a>
              <a
                href="https://github.com/ANIRUDH-Main"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2 px-3 rounded-lg bg-[#232325] hover:bg-[#2b2b2f] border border-white/[0.06] flex items-center justify-center gap-2 text-xs sm:text-sm font-medium text-[#ededed] transition-colors"
              >
                <Github className="w-4 h-4 text-[#a1a1a6]" />
                <span>GitHub</span>
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
