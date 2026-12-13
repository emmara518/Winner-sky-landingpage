import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { QuickSpecs } from './components/QuickSpecs';
import { FeaturesSection } from './components/FeaturesSection';
import { TechnicalSpecs } from './components/TechnicalSpecs';
import { GallerySection } from './components/GallerySection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { PurchaseSection } from './components/PurchaseSection';
import { FaqSection } from './components/FaqSection';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { StickyMobileCTA } from './components/StickyMobileCTA';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div dir="rtl" className="min-h-screen flex flex-col bg-[#F8F8F6] text-[#171717]">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <QuickSpecs />
          <FeaturesSection />
          <TechnicalSpecs />
          <GallerySection />
          <WhyChooseSection />
          <PurchaseSection />
          <FaqSection />
          <FinalCTA />
        </main>
        <Footer />
        <StickyMobileCTA />
      </div>
    </MotionConfig>
  );
}
