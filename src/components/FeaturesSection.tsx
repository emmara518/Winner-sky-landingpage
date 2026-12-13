import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PRODUCT_CONFIG, FeatureItem } from '../config/product';

interface FeatureCardProps {
  feature: FeatureItem;
  index: number;
  featured?: boolean;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ feature, index, featured = false }) => {
  const [imgError, setImgError] = useState(false);
  const isLightPhoto = feature.id === 'dashboard';

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.45,
        delay: index * 0.07,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`group bg-white border border-[#171717]/8 rounded-2xl overflow-hidden shadow-xs flex flex-col ${
        featured ? 'lg:col-span-2 lg:grid lg:grid-cols-12' : ''
      }`}
    >
      {/* Visual container with clip-path scroll reveal */}
      <motion.div
        initial={{ clipPath: 'inset(0 0 12% 0 round 12px)' }}
        whileInView={{ clipPath: 'inset(0 0 0% 0 round 0px)' }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className={`relative overflow-hidden flex items-center justify-center ${
          isLightPhoto ? 'bg-[#EAEAEA]' : 'bg-[#191C21]'
        } ${
          featured
            ? 'lg:col-span-7 min-h-[220px] sm:min-h-[260px] lg:min-h-[300px] p-4 sm:p-6'
            : 'h-48 sm:h-52 p-4'
        }`}
      >
        {/* Subtle diagonal accent stripe */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 right-0 w-24 h-2 bg-[#FF7900]"
          style={{ clipPath: 'polygon(15% 0, 100% 0, 100% 100%, 0 100%)' }}
        />

        {!imgError ? (
          <img
            src={feature.image}
            alt={feature.imageAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="text-center p-4 text-sm text-white/70">{feature.title}</div>
        )}
      </motion.div>

      {/* Editorial Copy */}
      <div
        className={`p-5 sm:p-6 flex flex-col justify-center ${
          featured ? 'lg:col-span-5 lg:p-8' : 'flex-1'
        }`}
      >
        <div className="flex items-center gap-2 text-xs font-bold text-[#FF7900] mb-2">
          <span className="font-latin tabular-nums">{feature.number}</span>
          <span aria-hidden="true">·</span>
          <span>{feature.subtitle}</span>
        </div>

        <h3 className="text-lg sm:text-xl font-extrabold text-[#171717] mb-2 leading-snug">
          {feature.title}
        </h3>

        <p className="text-sm sm:text-[15px] text-[#171717]/75 leading-relaxed">
          {feature.description}
        </p>
      </div>
    </motion.article>
  );
};

export const FeaturesSection: React.FC = () => {
  const [primaryFeature, ...restFeatures] = PRODUCT_CONFIG.features;

  return (
    <section id="features" className="py-14 sm:py-20 bg-[#EDEDEB]/55 border-y border-[#171717]/6">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10"
        >
          <div>
            <p className="text-sm font-bold text-[#FF7900] mb-1.5">التصميم والتفاصيل الهندسية</p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#171717] tracking-tight text-balance">
              أبرز مميزات Winner Sky E10
            </h2>
          </div>
          <div className="hidden sm:block w-24 h-1 bg-[#FF7900] rounded-full mb-2" aria-hidden="true" />
        </motion.div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 sm:gap-6">
          {primaryFeature && <FeatureCard feature={primaryFeature} index={0} featured />}
          {restFeatures.map((feature, idx) => (
            <FeatureCard key={feature.id} feature={feature} index={idx + 1} />
          ))}
        </div>
      </div>
    </section>
  );
};
