import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { PRODUCT_CONFIG } from '../config/product';
import { WhatsAppCTA } from './WhatsAppCTA';

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [imgError, setImgError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Subtle geometric parallax (disabled cleanly on small moves / reduced motion)
  const wedgeY = useTransform(scrollYProgress, [0, 1], [0, 42]);
  const accentStripX = useTransform(scrollYProgress, [0, 1], [0, -24]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative overflow-hidden pt-4 pb-8 sm:pt-8 sm:pb-12 lg:pt-10 lg:pb-14"
    >
      {/* Background subtle diagonal geometry */}
      <motion.div
        style={{ y: wedgeY }}
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute top-0 left-0 w-[56%] h-[88%] -z-10"
      >
        <div
          className="w-full h-full bg-gradient-to-br from-[#FF7900]/12 via-[#FF7900]/5 to-transparent"
          style={{ clipPath: 'polygon(0 0, 88% 0, 42% 100%, 0 100%)' }}
        />
      </motion.div>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* Right Column in RTL (Desktop: col 6, Mobile: Top header + Image split cleanly) */}
          <div className="lg:col-span-6 flex flex-col items-start text-right order-1">
            {/* Category Kicker (unboxed text, zero-pill discipline) */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm sm:text-base font-bold text-[#171717]/70 mb-2"
            >
              {PRODUCT_CONFIG.categoryLabel}
            </motion.p>

            {/* Brand & Model Expressive Lockup */}
            <motion.div
              dir="ltr"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-end w-full sm:w-auto mb-3"
            >
              <div className="font-latin font-extrabold italic tracking-tight text-xl sm:text-2xl leading-none text-[#171717]">
                WINNER <span className="text-[#E11D2E]">SKY</span>
              </div>
              <div className="relative flex items-center gap-2 mt-1">
                {/* Speed motion accents */}
                <span aria-hidden="true" className="hidden sm:flex flex-col gap-1.5 mr-1">
                  <span className="w-9 h-[3px] bg-[#FF7900] rounded-full" />
                  <span className="w-6 h-[3px] bg-[#FF7900]/75 rounded-full ml-3" />
                  <span className="w-11 h-[3px] bg-[#FF7900]/50 rounded-full" />
                </span>
                <span className="font-latin font-black italic tracking-tighter text-6xl sm:text-7xl lg:text-[5.25rem] leading-[0.9] text-[#171717]">
                  E<span className="text-[#FF7900]">10</span>
                </span>
              </div>
            </motion.div>

            {/* Primary Arabic Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="text-[1.85rem] sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#171717] leading-[1.2] tracking-tight text-balance mt-1"
            >
              {PRODUCT_CONFIG.hero.headline}
            </motion.h1>

            {/* Diagonal orange divider stroke */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: 'right' }}
              className="w-40 h-1 bg-[#FF7900] mt-3 mb-4 rounded-full"
              aria-hidden="true"
            />

            {/* Supporting Copy */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg text-[#171717]/80 leading-relaxed max-w-lg mb-5 lg:mb-6"
            >
              {PRODUCT_CONFIG.hero.subheadline}
            </motion.p>

            {/* Desktop Price & Primary CTA block (on mobile, we place this cleanly right below image too so product shows early) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="hidden lg:flex flex-col items-start gap-4 w-full max-w-sm"
            >
              {/* Price Card */}
              <div className="w-full bg-[#FF7900] text-white px-6 py-4 rounded-2xl shadow-lg shadow-[#FF7900]/20 relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-16 bg-white/10"
                  style={{ clipPath: 'polygon(0 0, 100% 0, 45% 100%, 0 100%)' }}
                />
                {PRODUCT_CONFIG.formattedOriginalPrice && (
                  <p className="text-sm text-white/80 line-through tabular-nums mb-0.5">
                    {PRODUCT_CONFIG.formattedOriginalPrice} {PRODUCT_CONFIG.currency}
                  </p>
                )}
                <div className="flex items-baseline gap-2">
                  <span className="font-latin text-4xl font-extrabold tabular-nums tracking-tight">
                    {PRODUCT_CONFIG.formattedPrice}
                  </span>
                  <span className="text-xl font-bold">{PRODUCT_CONFIG.currency}</span>
                </div>
              </div>

              <WhatsAppCTA
                label={PRODUCT_CONFIG.hero.ctaLabel}
                variant="dark"
                className="w-full justify-between"
              />
            </motion.div>
          </div>

          {/* Left Column in RTL: Product Visual + Dynamic Diagonal Orange Backdrop */}
          <div className="lg:col-span-6 order-2 relative flex items-center justify-center">
            <div className="relative w-full max-w-[520px] mx-auto">
              {/* Animated Diagonal Orange Geometric Graphic behind the product */}
              <motion.div
                initial={{ opacity: 0, x: -30, scale: 0.94 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                style={{ x: accentStripX }}
                aria-hidden="true"
                className="absolute -inset-2 sm:-inset-3 bg-[#FF7900] rounded-3xl -z-10"
              >
                <div
                  className="w-full h-full bg-[#171717]/10 rounded-3xl"
                  style={{ clipPath: 'polygon(0 18%, 100% 0, 100% 100%, 0 82%)' }}
                />
              </motion.div>

              {/* Scooter Image Frame */}
              <motion.div
                initial={{ opacity: 0, scale: 0.94, x: -20 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="relative bg-[#EDEDEB] rounded-2xl overflow-hidden shadow-xl shadow-black/10 border border-black/5 aspect-[4/4.6] sm:aspect-[5/5.8] flex items-center justify-center"
              >
                {!imgError ? (
                  <img
                    src={PRODUCT_CONFIG.images.hero}
                    alt={`${PRODUCT_CONFIG.fullName} — السكوتر الكهربائي باللون الأسود والأحمر`}
                    onError={() => setImgError(true)}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain bg-[#F4F4F2]"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center p-8 text-center text-[#171717]/70">
                    <span className="font-latin font-black text-2xl mb-1">WINNER SKY E10</span>
                    <span className="text-sm">السكوتر الكهربائي</span>
                  </div>
                )}
              </motion.div>
            </div>
          </div>

          {/* Mobile Price & Primary CTA immediately below the scooter */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden order-3 flex flex-col gap-3 w-full max-w-[520px] mx-auto"
          >
            <div className="w-full bg-[#FF7900] text-white px-5 py-3.5 rounded-2xl shadow-md shadow-[#FF7900]/20 flex items-center justify-between">
              <span className="text-sm font-bold text-white/95">السعر الرسمي</span>
              <div className="flex items-baseline gap-1.5">
                {PRODUCT_CONFIG.formattedOriginalPrice && (
                  <span className="text-xs line-through text-white/75 tabular-nums ml-2">
                    {PRODUCT_CONFIG.formattedOriginalPrice}
                  </span>
                )}
                <span className="font-latin text-3xl font-extrabold tabular-nums tracking-tight">
                  {PRODUCT_CONFIG.formattedPrice}
                </span>
                <span className="text-base font-bold">{PRODUCT_CONFIG.currency}</span>
              </div>
            </div>

            <WhatsAppCTA
              label={PRODUCT_CONFIG.hero.ctaLabel}
              variant="dark"
              className="w-full justify-center"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
