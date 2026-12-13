import React from 'react';
import { motion } from 'motion/react';
import { BatteryCharging, Zap, Route, Gauge } from 'lucide-react';
import { PRODUCT_CONFIG, QuickSpecItem } from '../config/product';

const ICON_MAP: Record<QuickSpecItem['icon'], React.ComponentType<{ className?: string }>> = {
  battery: BatteryCharging,
  zap: Zap,
  route: Route,
  gauge: Gauge,
};

export const QuickSpecs: React.FC = () => {
  // إخفاء أي مواصفة غير مؤكدة (قيمة فارغة أو null)
  const verifiedSpecs = PRODUCT_CONFIG.quickSpecs.filter(
    (item) => item.value !== null && item.value.trim().length > 0
  );

  if (verifiedSpecs.length === 0) return null;

  return (
    <section aria-label="أبرز المواصفات السريعة" className="pb-12 sm:pb-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {verifiedSpecs.map((spec, index) => {
            const Icon = ICON_MAP[spec.icon];
            return (
              <motion.div
                key={spec.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="bg-white border border-[#171717]/8 rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col items-start gap-2.5"
              >
                <div className="w-10 h-10 rounded-xl bg-[#FF7900]/10 text-[#FF7900] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-semibold text-[#171717]/65 mb-0.5">
                    {spec.label}
                  </p>
                  <p
                    dir="ltr"
                    className="text-base sm:text-lg font-extrabold text-[#171717] tabular-nums text-right"
                  >
                    {spec.value}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
