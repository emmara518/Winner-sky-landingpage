import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Expand, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { PRODUCT_CONFIG, GalleryItem } from '../config/product';

export const GallerySection: React.FC = () => {
  const items = PRODUCT_CONFIG.gallery;
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
  }, [items.length]);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev - 1 + items.length) % items.length));
  }, [items.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showNext(); // In RTL, left advances visually
      if (e.key === 'ArrowRight') showPrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, closeLightbox, showNext, showPrev]);

  const markError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  const renderCardContent = (item: GalleryItem, idx: number, isMobile = false) => {
    const isLightBg =
      item.id === 'g-hero' || item.id === 'g-handlebar' || item.id === 'g-rider';

    return (
      <button
        type="button"
        onClick={() => setSelectedIndex(idx)}
        aria-label={`عرض صورة: ${item.title}`}
        className={`group relative w-full text-right overflow-hidden rounded-2xl border border-[#171717]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900] ${
          isLightBg ? 'bg-[#EAEAE6]' : 'bg-[#191C21]'
        } ${
          isMobile
            ? 'h-64'
            : idx === 0
              ? 'h-full min-h-[340px] lg:min-h-[440px]'
              : 'h-56 lg:h-[212px]'
        }`}
      >
        {!failedImages[item.id] ? (
          <img
            src={item.image}
            alt={item.imageAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => markError(item.id)}
            className={`w-full h-full transition-transform duration-300 ease-out group-hover:scale-[1.04] ${
              item.id === 'g-hero' ? 'object-contain p-3' : 'object-contain p-3'
            }`}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-sm text-[#171717]/60 p-4">
            {item.title}
          </div>
        )}

        {/* Measured contrast scrim at bottom */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 via-black/35 to-transparent pointer-events-none"
        />

        {/* Diagonal corner cut accent */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-0 w-12 h-1.5 bg-[#FF7900] opacity-90"
        />

        <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-2 text-white">
          <span className="text-sm sm:text-base font-bold leading-tight">{item.title}</span>
          <span className="w-8 h-8 rounded-lg bg-white/15 backdrop-blur-xs flex items-center justify-center shrink-0 group-hover:bg-[#FF7900] transition-colors">
            <Expand className="w-4 h-4" aria-hidden="true" />
          </span>
        </div>
      </button>
    );
  };

  const activeItem = selectedIndex !== null ? items[selectedIndex] : null;

  return (
    <section id="gallery" className="py-14 sm:py-20 bg-[#EDEDEB]/55 border-y border-[#171717]/6">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-end justify-between gap-4 mb-8 sm:mb-10"
        >
          <div>
            <p className="text-sm font-bold text-[#FF7900] mb-1.5">صور حقيقية للمنتج</p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#171717] tracking-tight">
              معرض Winner Sky E10
            </h2>
          </div>
          <p className="hidden sm:block text-sm text-[#171717]/65">
            اضغط على أي صورة للتكبير
          </p>
        </motion.div>

        {/* Mobile Horizontal Swipe Gallery */}
        <div className="md:hidden -mx-4 px-4 flex gap-3 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2">
          {items.map((item, idx) => (
            <div key={item.id} className="snap-center shrink-0 w-[80vw] max-w-[320px]">
              {renderCardContent(item, idx, true)}
            </div>
          ))}
        </div>

        {/* Desktop Asymmetric Grid */}
        <div className="hidden md:grid md:grid-cols-12 gap-4 lg:gap-5">
          {/* Tall Main Photo */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-5"
          >
            {items[0] && renderCardContent(items[0], 0)}
          </motion.div>

          {/* Right Asymmetric Grid of Details */}
          <div className="md:col-span-7 grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
            {items.slice(1).map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.42,
                  delay: (i + 1) * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={i === 0 || i === 5 ? 'lg:col-span-2' : 'col-span-1'}
              >
                {renderCardContent(item, i + 1)}
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && selectedIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl bg-[#171717] text-white rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
            >
              {/* Top bar */}
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
                <div>
                  <h3 className="text-base sm:text-lg font-bold">{activeItem.title}</h3>
                  <p className="text-xs sm:text-sm text-white/65">{activeItem.caption}</p>
                </div>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="إغلاق عرض الصورة"
                  className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Image stage */}
              <div className="relative bg-[#111317] h-[55vh] max-h-[520px] min-h-[280px] flex items-center justify-center p-4 sm:p-8">
                <img
                  src={activeItem.image}
                  alt={activeItem.imageAlt}
                  referrerPolicy="no-referrer"
                  className="max-w-full max-h-full object-contain"
                />

                {/* Prev/Next Controls */}
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="الصورة السابقة"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 hover:bg-[#FF7900] text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="الصورة التالية"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 hover:bg-[#FF7900] text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
              </div>

              {/* Thumbnail strip */}
              <div className="px-4 py-3 bg-[#171717] border-t border-white/10 flex items-center justify-between gap-2 overflow-x-auto no-scrollbar">
                <div className="flex items-center gap-2">
                  {items.map((thumb, idx) => (
                    <button
                      key={thumb.id}
                      type="button"
                      onClick={() => setSelectedIndex(idx)}
                      aria-label={`اختر ${thumb.title}`}
                      className={`w-12 h-12 rounded-lg overflow-hidden border-2 shrink-0 transition-all ${
                        idx === selectedIndex
                          ? 'border-[#FF7900] opacity-100'
                          : 'border-transparent opacity-55 hover:opacity-90'
                      }`}
                    >
                      <img
                        src={thumb.image}
                        alt=""
                        className="w-full h-full object-contain bg-[#22252B]"
                      />
                    </button>
                  ))}
                </div>
                <span className="text-xs text-white/60 tabular-nums shrink-0 font-latin">
                  {selectedIndex + 1} / {items.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
