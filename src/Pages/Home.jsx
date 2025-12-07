
import Navbar from '@/Components/resort/Navbar';
import HeroSlider from '@/Components/resort/HeroSlider';
import BookingWidget from '@/Components/resort/BookingWidget';
import WelcomeSection from '@/Components/resort/Welcome';
import SpotlightSection from '@/Components/resort/SpotlightSection';
import RoomsSection from '@/Components/resort/RoomsSection';
import DiningSection from '@/Components/resort/DiningSection';
import ExperiencesSection from '@/Components/resort/ExperiencesSection';
import GallerySection from '@/Components/resort/GallerySection';
import TestimonialsSection from '@/Components/resort/TestimonialsSection';
import Footer from '@/Components/resort/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Custom fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Inter:wght@300;400;500;600;700&display=swap');
        
        .font-serif {
          font-family: 'Cormorant Garamond', Georgia, serif;
        }
        
        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }
      `}</style>

      <Navbar />
      <HeroSlider />
      <BookingWidget />
      <WelcomeSection />
      <SpotlightSection />
      <RoomsSection />
      <DiningSection />
      <ExperiencesSection />
      <GallerySection />
      <TestimonialsSection />
      <Footer />
    </div>
  );
}