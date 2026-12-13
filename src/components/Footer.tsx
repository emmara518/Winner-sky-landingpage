import React from 'react';
import { MessageCircle, MapPin, Clock } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { PRODUCT_CONFIG, getWhatsAppUrl } from '../config/product';

export const Footer: React.FC = () => {
  const configuredSocials = PRODUCT_CONFIG.contact.socials.filter(
    (s) => s.url !== null && s.url.trim().length > 0
  );

  return (
    <footer className="bg-[#171717] text-white pt-12 pb-24 lg:pb-12 border-t border-white/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          {/* Brand Summary */}
          <div className="md:col-span-5 flex flex-col items-start gap-3">
            <BrandMark inverted />
            <p className="text-sm text-white/70 leading-relaxed max-w-sm">
              السكوتر الكهربائي <span dir="ltr" className="font-latin font-semibold text-white">WINNER SKY E10</span> — تصميم رياضي باللونين الأسود والأحمر، متاح للطلب المباشر في مصر بسعر {PRODUCT_CONFIG.formattedPrice} {PRODUCT_CONFIG.currency}.
            </p>
          </div>

          {/* Site Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-bold text-white mb-3">روابط الصفحة</h3>
            <ul className="flex flex-col gap-2 text-sm text-white/70">
              <li>
                <a href="#hero" className="hover:text-[#FF7900] transition-colors">
                  الرئيسية
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-[#FF7900] transition-colors">
                  المميزات
                </a>
              </li>
              <li>
                <a href="#specs" className="hover:text-[#FF7900] transition-colors">
                  المواصفات الفنية
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#FF7900] transition-colors">
                  الصور
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#FF7900] transition-colors">
                  الأسئلة الشائعة
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-bold text-white mb-3">التواصل والطلبات</h3>
            <ul className="flex flex-col gap-2.5 text-sm text-white/75">
              <li>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#FF7900] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#FF7900] shrink-0" aria-hidden="true" />
                  <span>واتساب:</span>
                  <span dir="ltr" className="font-latin font-semibold tabular-nums">
                    {PRODUCT_CONFIG.contact.whatsappDisplay}
                  </span>
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#FF7900] shrink-0" aria-hidden="true" />
                <span>{PRODUCT_CONFIG.contact.location}</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#FF7900] shrink-0" aria-hidden="true" />
                <span>{PRODUCT_CONFIG.contact.hours}</span>
              </li>
            </ul>

            {configuredSocials.length > 0 && (
              <div className="mt-4 flex items-center gap-3">
                {configuredSocials.map((social) => (
                  <a
                    key={social.id}
                    href={social.url!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-white/75 hover:text-[#FF7900] transition-colors"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/55">
          <p>
            © {new Date().getFullYear()} <span dir="ltr" className="font-latin">WINNER SKY E10</span>. جميع الحقوق محفوظة.
          </p>
          <p className="tabular-nums">السعر الرسمي: {PRODUCT_CONFIG.formattedPrice} {PRODUCT_CONFIG.currency}</p>
        </div>
      </div>
    </footer>
  );
};
