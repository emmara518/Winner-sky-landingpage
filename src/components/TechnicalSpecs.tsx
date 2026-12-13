import React from 'react';
import { motion } from 'motion/react';
import { PRODUCT_CONFIG } from '../config/product';

export const TechnicalSpecs: React.FC = () => {
  // إخفاء أي صف غير مؤكد (null أو فارغ)
  const visibleSpecs = PRODUCT_CONFIG.technicalSpecs.filter(
    (row) => row.value !== null && row.value.trim().length > 0
  );

  if (visibleSpecs.length === 0) return null;

  return (
    <section id="specs" className="py-14 sm:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 sm:mb-10"
        >
          <p className="text-sm font-bold text-[#FF7900] mb-1.5">المعطيات الفنية المعتمدة</p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#171717] tracking-tight">
            المواصفات الفنية
          </h2>
        </motion.div>

        {/* Two-column on desktop, stacked on mobile */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white border border-[#171717]/10 rounded-2xl overflow-hidden shadow-xs"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {visibleSpecs.map((spec, index) => {
              const isLastRowDesktop =
                index >= visibleSpecs.length - (visibleSpecs.length % 2 === 0 ? 2 : 1);
              return (
                <div
                  key={spec.id}
                  className={`flex items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-4.5 border-b border-[#171717]/8 ${
                    isLastRowDesktop ? 'lg:border-b-0' : ''
                  } ${
                    index % 2 === 0 ? 'lg:border-l lg:border-l-[#171717]/8' : ''
                  } last:border-b-0`}
                >
                  <span className="text-sm sm:text-base font-semibold text-[#171717]/70">
                    {spec.label}
                  </span>
                  <span
                    dir="auto"
                    className="text-sm sm:text-base font-bold text-[#171717] tabular-nums text-left"
                  >
                    {spec.value}
                  </span>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
