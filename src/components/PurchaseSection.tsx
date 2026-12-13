import React from 'react';
import { motion } from 'motion/react';
import { Phone } from 'lucide-react';
import { PRODUCT_CONFIG } from '../config/product';
import { WhatsAppCTA } from './WhatsAppCTA';

export const PurchaseSection: React.FC = () => {
  return (
    <section id="order" className="py-10 sm:py-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-3xl bg-[#171717] text-white p-6 sm:p-10 lg:p-12 shadow-xl shadow-black/15"
        >
          {/* Dynamic Diagonal Orange Accent */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-1/3 bg-[#FF7900] hidden md:block"
            style={{ clipPath: 'polygon(0 0, 72% 0, 18% 100%, 0 100%)' }}
          />
          <div
            aria-hidden="true"
            className="absolute top-0 inset-x-0 h-1.5 bg-[#FF7900] md:hidden"
          />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="max-w-xl">
              <p className="text-sm font-bold text-[#FF7900] mb-2">الطلب المباشر</p>
              <h2
                dir="ltr"
                className="font-latin text-3xl sm:text-4xl lg:text-5xl font-black italic tracking-tight text-right"
              >
                WINNER SKY <span className="text-[#FF7900]">E10</span>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-white/75 leading-relaxed">
                تواصل معنا مباشرة عبر واتساب لتأكيد التوفر، معرفة تفاصيل الاستلام والشحن المتاح لمحافظتك، وإتمام الطلب بسهولة.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col items-stretch sm:items-center md:items-end gap-4 shrink-0">
              <div className="bg-white/10 border border-white/15 rounded-2xl px-6 py-4 text-right md:text-left">
                <p className="text-xs font-semibold text-white/70 mb-1">السعر الرسمي</p>
                {PRODUCT_CONFIG.formattedOriginalPrice && (
                  <p className="text-sm text-white/60 line-through tabular-nums">
                    {PRODUCT_CONFIG.formattedOriginalPrice} {PRODUCT_CONFIG.currency}
                  </p>
                )}
                <div className="flex items-baseline gap-2">
                  <span className="font-latin text-3xl sm:text-4xl font-extrabold text-[#FF7900] tabular-nums">
                    {PRODUCT_CONFIG.formattedPrice}
                  </span>
                  <span className="text-lg font-bold text-white">{PRODUCT_CONFIG.currency}</span>
                </div>
              </div>

              <div className="flex flex-col items-stretch sm:items-end gap-2">
                <WhatsAppCTA label="اطلب الآن عبر واتساب" variant="orange" />
                <a
                  href={`tel:${PRODUCT_CONFIG.whatsapp.displayPhone}`}
                  dir="ltr"
                  className="inline-flex items-center justify-center sm:justify-end gap-1.5 text-xs sm:text-sm text-white/75 hover:text-white transition-colors tabular-nums py-1"
                >
                  <Phone className="w-3.5 h-3.5 text-[#FF7900]" aria-hidden="true" />
                  <span>{PRODUCT_CONFIG.whatsapp.displayPhone}</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
