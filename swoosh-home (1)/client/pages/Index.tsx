import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ProductFeatures from '@/components/ProductFeatures';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';

export default function Index() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-aseer-purple/30 to-aseer-purple/30">
      <Navbar />
      <HeroSection />
      <ProductFeatures />
      <CTASection />
      <Footer />
    </div>
  );
}
