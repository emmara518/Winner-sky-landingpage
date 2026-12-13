import React, { useState } from 'react';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { WhatsAppCTA } from './WhatsAppCTA';

const NAV_LINKS = [
  { href: '#hero', label: 'الرئيسية' },
  { href: '#features', label: 'المميزات' },
  { href: '#specs', label: 'المواصفات' },
  { href: '#gallery', label: 'الصور' },
  { href: '#faq', label: 'الأسئلة الشائعة' },
];

export const Navbar: React.FC = () => {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 24);
  });

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#F8F8F6]/92 backdrop-blur-md border-b border-[#171717]/10 shadow-xs'
          : 'bg-[#F8F8F6]/70 backdrop-blur-xs border-b border-transparent'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#hero"
          aria-label="WINNER SKY E10 - الرئيسية"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900] rounded-md py-1"
        >
          <BrandMark />
        </a>

        {/* Zone 2: Desktop Navigation Links */}
        <nav aria-label="التنقل الرئيسي" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-[#171717]/80 hover:text-[#171717] transition-colors relative py-1 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:bottom-0 after:right-0 after:w-0 after:h-[2px] after:bg-[#FF7900] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900] rounded-xs"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <WhatsAppCTA label="اطلب الآن" variant="compact" showArrow={false} />

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#171717] hover:bg-[#EDEDEB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900]"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Compact Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="قائمة الجوال"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden border-t border-[#171717]/10 bg-[#F8F8F6] px-4 py-4 shadow-lg"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={handleLinkClick}
                    className="flex items-center justify-between px-3 py-3 rounded-lg text-base font-semibold text-[#171717] hover:bg-[#EDEDEB] transition-colors"
                  >
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
