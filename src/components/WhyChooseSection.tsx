import React from 'react';
import { motion } from 'motion/react';
import { PRODUCT_CONFIG } from '../config/product';

export const WhyChooseSection: React.FC = () => {
  return (
    <section aria-labelledby="why-choose-heading" className="py-14 sm:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Editorial Lead */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4"
          >
            <p className="text-sm font-bold text-[#FF7900] mb-1.5">قيمة عملية واضحة</p>
            <h2
              id="why-choose-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#171717] tracking-tight leading-snug text-balance"
            >
              لماذا تختار Winner Sky E10؟
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#171717]/75 leading-relaxed">
              تجهيز متوازن يجمع بين المظهر الرياضي والتفاصيل العملية المصممة للاستخدام اليومي في الشوارع المصرية.
            </p>
          </motion.div>

          {/* Numbered Characteristics Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {PRODUCT_CONFIG.whyChoose.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.42,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="bg-white border border-[#171717]/10 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col gap-2"
              >
                <span className="font-latin text-sm font-extrabold text-[#FF7900] tabular-nums">
                  {item.number}
                </span>
                <h3 className="text-lg font-extrabold text-[#171717]">{item.title}</h3>
                <p className="text-sm sm:text-[15px] text-[#171717]/75 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
