import GlobalPreloader from '@/components/GlobalPreloader';
import SmoothScroll from '@/components/SmoothScroll';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Ticker from '@/components/Ticker';
import FeatureSection from '@/components/FeatureSection';
import Reviews from '@/components/Reviews';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <SmoothScroll>
      <div className="min-h-screen bg-black text-white font-sans selection:bg-brand-neon selection:text-black">
        <GlobalPreloader />
        <Navbar />
        <main>
          <Hero />
          <Ticker />
          <FeatureSection />
          <Reviews />
          <Footer />
        </main>
      </div>
    </SmoothScroll>
  );
}


