import React, { useState } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { PRODUCT_CONFIG, getWhatsAppUrl } from '../config/product';

export const StickyMobileCTA: React.FC = () => {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    // Appears smoothly after scrolling past the hero
    setVisible(latest > 440);
  });

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#171717]/95 backdrop-blur-md border-t border-white/10 px-4 py-2.5 shadow-2xl"
        >
          <div className="flex items-center justify-between gap-3 max-w-lg mx-auto">
            <div className="flex flex-col leading-tight shrink-0">
              <span dir="ltr" className="font-latin text-[11px] font-bold text-white/70 text-right">
                WINNER SKY E10
              </span>
              <span className="text-base font-extrabold text-white tabular-nums">
                {PRODUCT_CONFIG.formattedPrice} {PRODUCT_CONFIG.currency}
              </span>
            </div>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 max-w-[220px] inline-flex items-center justify-center gap-2 bg-[#FF7900] hover:bg-[#E86D00] text-white font-bold text-sm px-4 py-2.5 rounded-xl min-h-[44px] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>اطلب عبر واتساب</span>
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
