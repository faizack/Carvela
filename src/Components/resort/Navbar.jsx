import  { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Mail, Instagram, Facebook } from 'lucide-react';

const navLinks = [
  { name: 'Rooms', path: '/rooms' },
  { name: 'Dining', path: '/dining' },
  { name: 'Experiences', path: '/experiences' },
  { name: 'Weddings', path: '/weddings' },
  { name: 'Events', path: '/events' },
  { name: 'About', path: '/about' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Offers', path: '/offers' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Bar */}
      <div className="hidden md:block fixed top-0 left-0 right-0 z-50 bg-[#1a365d]/90 backdrop-blur-sm text-white text-xs">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <a href="#" className="flex items-center gap-2 hover:text-[#c9a227] transition-colors">
              <Phone className="w-3 h-3" />
              +91 832 669 5000
            </a>
            <a href="#" className="flex items-center gap-2 hover:text-[#c9a227] transition-colors">
              <Mail className="w-3 h-3" />
              Contact Us
            </a>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/gallery" className="hover:text-[#c9a227] transition-colors">Gallery</Link>
            <span className="text-white/30">|</span>
            <a href="#" className="hover:text-[#c9a227] transition-colors">Guest Videos</a>
            <span className="text-white/30">|</span>
            <div className="flex items-center gap-3 ml-2">
              <a href="#" className="hover:text-[#c9a227] transition-colors"><Instagram className="w-4 h-4" /></a>
              <a href="#" className="hover:text-[#c9a227] transition-colors"><Facebook className="w-4 h-4" /></a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'top-0 bg-white/95 backdrop-blur-md shadow-lg'
            : 'top-0 md:top-8 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            {/* Logo */}
            <Link to="/" className="flex items-center">
              <img
                src="https://assets.simplotel.com/simplotel/image/upload/x_0,y_0,w_565,h_311,r_0,c_crop,q_80,dpr_1,f_auto,fl_progressive/w_355,h_200,f_auto,c_fit/caravela-beach-resort-goa/CBR_RED_ib4b6z"
                alt="Caravela Beach Resort, Goa"
                className="h-12 md:h-16 w-auto"
              />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-2 text-xs uppercase tracking-wider transition-colors ${
                    isScrolled
                      ? location.pathname === link.path
                        ? 'text-[#c9a227]'
                        : 'text-[#1a365d]/70 hover:text-[#c9a227]'
                      : location.pathname === link.path
                        ? 'text-[#c9a227]'
                        : 'text-white/90 hover:text-white'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Book Now Button */}
            <div className="flex items-center gap-4">
              <a
                href="#"
                className={`hidden md:inline-block px-6 py-2.5 text-xs uppercase tracking-wider font-medium rounded transition-all ${
                  isScrolled
                    ? 'bg-[#1a365d] text-white hover:bg-[#c9a227] hover:text-[#1a365d]'
                    : 'bg-white text-[#1a365d] hover:bg-[#c9a227]'
                }`}
              >
                Book Now
              </a>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className={`lg:hidden p-2 ${isScrolled ? 'text-[#1a365d]' : 'text-white'}`}
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 z-50 bg-[#1a365d]"
          >
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between p-4 border-b border-white/10">
                <img
                  src="https://assets.simplotel.com/simplotel/image/upload/x_0,y_0,w_565,h_311,r_0,c_crop,q_80,dpr_1,f_auto,fl_progressive/w_355,h_200,f_auto,c_fit/caravela-beach-resort-goa/CBR_RED_ib4b6z"
                  alt="Caravela Beach Resort"
                  className="h-12 w-auto brightness-0 invert"
                />
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 text-white"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <nav className="flex-1 p-6 overflow-y-auto">
                {navLinks.map((link, idx) => (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <Link
                      to={link.path}
                      className={`block py-4 text-xl border-b border-white/10 transition-colors ${
                        location.pathname === link.path
                          ? 'text-[#c9a227]'
                          : 'text-white/80 hover:text-[#c9a227]'
                      }`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className="p-6 border-t border-white/10">
                <a
                  href="#"
                  className="block w-full py-4 bg-[#c9a227] text-[#1a365d] text-center font-medium uppercase tracking-wider rounded"
                >
                  Book Now
                </a>
                <div className="flex items-center justify-center gap-4 mt-6 text-white/50">
                  <a href="#" className="flex items-center gap-2 text-sm">
                    <Phone className="w-4 h-4" />
                    +91 832 669 5000
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}