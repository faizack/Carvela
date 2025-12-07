import Navbar from '@/Components/resort/Navbar';
import Footer from '@/Components/resort/Footer';

export default function PageLayout({ children }) {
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
      {children}
      <Footer />
    </div>
  );
}

