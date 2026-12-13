import React from 'react';
import { motion } from 'motion/react';
import { MessageCircle, ChevronLeft } from 'lucide-react';
import { getWhatsAppUrl, PRODUCT_CONFIG } from '../config/product';

interface WhatsAppCTAProps {
  label?: string;
  customMessage?: string;
  variant?: 'dark' | 'orange' | 'compact';
  className?: string;
  showArrow?: boolean;
}

export const WhatsAppCTA: React.FC<WhatsAppCTAProps> = ({
  label = PRODUCT_CONFIG.hero.ctaLabel,
  customMessage,
  variant = 'dark',
  className = '',
  showArrow = true,
}) => {
  const href = getWhatsAppUrl(customMessage);

  const variantStyles = {
    dark: 'bg-[#171717] text-white hover:bg-[#262626] shadow-md shadow-black/10',
    orange: 'bg-[#FF7900] text-white hover:bg-[#E86D00] shadow-md shadow-[#FF7900]/20',
    compact: 'bg-[#FF7900] text-white hover:bg-[#E86D00]',
  }[variant];

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
      className={`inline-flex items-center justify-center gap-2.5 whitespace-nowrap shrink-0 rounded-xl font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900] focus-visible:ring-offset-2 ${
        variant === 'compact' ? 'px-4 py-2 text-sm min-h-[40px]' : 'px-6 py-3.5 text-base min-h-[48px]'
      } ${variantStyles} ${className}`}
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
      {showArrow && variant !== 'compact' && (
        <ChevronLeft className="w-4 h-4 shrink-0 opacity-80" aria-hidden="true" />
      )}
    </motion.a>
  );
};
