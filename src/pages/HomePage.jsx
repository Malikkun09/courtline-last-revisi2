import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import HeroSection from '../components/sections/HeroSection';
import AboutSection from '../components/sections/AboutSection';
import FacilitiesSection from '../components/sections/FacilitiesSection';
import CourtsSection from '../components/sections/CourtsSection';
import PricingSection from '../components/sections/PricingSection';
import GallerySection from '../components/sections/GallerySection';
import ReviewsSection from '../components/sections/ReviewsSection';
import RulesSection from '../components/sections/RulesSection';
import ContactSection from '../components/sections/ContactSection';

export default function HomePage() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, [location]);

  return (
    <main>
      <HeroSection />
      <AboutSection />
      <FacilitiesSection />
      <CourtsSection />
      <PricingSection />
      <GallerySection />
      <RulesSection />
      <ReviewsSection />
      <ContactSection />
    </main>
  );
}
