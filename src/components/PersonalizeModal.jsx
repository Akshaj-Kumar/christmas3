import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Copy, X } from 'lucide-react';

export default function PersonalizeModal({ isOpen, onClose, config, onSave }) {
  const [toName, setToName] = useState(config.toName);
  const [fromName, setFromName] = useState(config.fromName);
  const [wishes, setWishes] = useState(config.wishes);
  const [letterText, setLetterText] = useState(config.letterParagraphs.join('\n\n'));
  const [copied, setCopied] = useState(false);

  const handleApply = (e) => {
    e.preventDefault();
    const cleanedParagraphs = letterText
      .split(/\n{2,}/)
      .map((s) => s.trim())
      .filter(Boolean);

    onSave({
      toName: toName.trim() || 'Emma',
      fromName: fromName.trim() || 'James',
      wishes: wishes.map((w, i) => w.trim() || config.wishes[i]),
      letterParagraphs: cleanedParagraphs.length ? cleanedParagraphs : config.letterParagraphs,
    });
    onClose();
  };

  const handleCopyShareLink = async () => {
    const url = new URL(window.location.href);
    url.searchParams.set('to', toName.trim() || 'Emma');
    url.searchParams.set('from', fromName.trim() || 'James');
    try {
      await navigator.clipboard.writeText(url.toString());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#241a18]/45 backdrop-blur-sm p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 8 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md max-h-[88vh] overflow-y-auto bg-[#fffcf8] rounded-2xl border border-[#e5d8ce] shadow-2xl p-6 text-left"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="font-script text-[20px] text-[#c86d7c] leading-none">make it yours</p>
                <h2 className="font-serif font-semibold text-[26px] text-[#2c2220]">
                  Personalize Snow Globe
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-full border border-[#e3d7ce] flex items-center justify-center text-[#6f5f59] hover:bg-[#f5ece4]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleApply} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[12px] font-medium text-[#6f5f59] mb-1">
                    Recipient Name
                  </label>
                  <input
                    type="text"
                    value={toName}
                    onChange={(e) => setToName(e.target.value)}
                    placeholder="Emma"
                    className="w-full px-3 py-2 rounded-lg border border-[#dfd2c8] bg-white text-[14px] text-[#2c2220] focus:outline-none focus:border-[#a81d3a]"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-[#6f5f59] mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={fromName}
                    onChange={(e) => setFromName(e.target.value)}
                    placeholder="James"
                    className="w-full px-3 py-2 rounded-lg border border-[#dfd2c8] bg-white text-[14px] text-[#2c2220] focus:outline-none focus:border-[#a81d3a]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[12px] font-medium text-[#6f5f59] mb-1.5">
                  Four Heart Wishes
                </label>
                <div className="space-y-2">
                  {wishes.map((wish, idx) => (
                    <input
                      key={idx}
                      type="text"
                      value={wish}
                      onChange={(e) =>
                        setWishes((prev) => prev.map((w, i) => (i === idx ? e.target.value : w)))
                      }
                      className="w-full px-3 py-1.5 rounded-lg border border-[#dfd2c8] bg-white text-[13px] text-[#2c2220] focus:outline-none focus:border-[#a81d3a]"
                    />
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[12px] font-medium text-[#6f5f59] mb-1">
                  Christmas Letter (separate paragraphs with a blank line)
                </label>
                <textarea
                  rows={5}
                  value={letterText}
                  onChange={(e) => setLetterText(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#dfd2c8] bg-white text-[13px] leading-relaxed text-[#2c2220] focus:outline-none focus:border-[#a81d3a]"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                <button
                  type="button"
                  onClick={handleCopyShareLink}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#d9cbc1] bg-white hover:bg-[#f7efe8] text-[13px] text-[#4e3f3c] transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Link copied!' : 'Copy share link'}
                </button>

                <button
                  type="submit"
                  className="px-6 py-2 rounded-full bg-[#a81d3a] hover:bg-[#8d152e] text-white text-[13px] font-medium shadow-md transition-colors"
                >
                  Save changes
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
