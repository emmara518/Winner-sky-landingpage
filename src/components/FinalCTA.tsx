import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PRODUCT_CONFIG } from '../config/product';
import { WhatsAppCTA } from './WhatsAppCTA';

export const FinalCTA: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <section aria-labelledby="final-cta-heading" className="py-14 sm:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white border border-[#171717]/10 rounded-3xl overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12 items-center"
        >
          {/* Text & CTA Column */}
          <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col items-start text-right order-2 lg:order-1">
            <p className="text-sm font-bold text-[#FF7900] mb-2">ابدأ رحلتك الآن</p>
            <h2
              id="final-cta-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#171717] leading-snug text-balance mb-3"
            >
              جاهز لتجربة <span dir="ltr" className="font-latin">Winner Sky E10</span>؟
            </h2>
            <p className="text-sm sm:text-base text-[#171717]/75 leading-relaxed mb-6">
              تواصل الآن عبر واتساب لطلب السكوتر الكهربائي والحصول على كافة التفاصيل مباشرة.
            </p>

            <div className="flex flex-wrap items-center gap-4 w-full">
              <div className="bg-[#EDEDEB] px-5 py-3 rounded-xl flex items-baseline gap-2">
                <span className="font-latin text-2xl sm:text-3xl font-extrabold text-[#171717] tabular-nums">
                  {PRODUCT_CONFIG.formattedPrice}
                </span>
                <span className="text-base font-bold text-[#171717]/80">
                  {PRODUCT_CONFIG.currency}
                </span>
              </div>

              <WhatsAppCTA label="اطلب الآن عبر واتساب" variant="orange" />
            </div>
          </div>

          {/* Rider Visual Column */}
          <div className="lg:col-span-6 relative h-60 sm:h-72 lg:h-full lg:min-h-[340px] bg-[#F4EFEA] flex items-center justify-center overflow-hidden order-1 lg:order-2">
            <div
              aria-hidden="true"
              className="absolute inset-y-0 right-0 w-24 bg-[#FF7900]"
              style={{ clipPath: 'polygon(65% 0, 100% 0, 100% 100%, 0 100%)' }}
            />
            {!imgError ? (
              <img
                src={PRODUCT_CONFIG.images.rider}
                alt="قيادة السكوتر الكهربائي Winner Sky E10"
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="relative z-10 w-full h-full object-contain p-4"
              />
            ) : (
              <div className="font-latin font-black text-2xl text-[#171717]/60">
                WINNER SKY E10
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
