import  { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const images = [
  {
    src: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80',
    title: 'Aerial View',
  },
  {
    src: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80',
    title: 'Pool Area',
  },
  {
    src: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&q=80',
    title: 'Beach Sunset',
  },
  {
    src: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80',
    title: 'Ocean View',
  },
  {
    src: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80',
    title: 'Luxury Suite',
  },
  {
    src: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
    title: 'Garden Villa',
  },
  {
    src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
    title: 'Restaurant',
  },
  {
    src: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&q=80',
    title: 'Wedding Venue',
  },
];

export default function GallerySection() {
  const [selectedImage, setSelectedImage] = useState(null);

  const openLightbox = (idx) => setSelectedImage(idx);
  const closeLightbox = () => setSelectedImage(null);
  const nextImage = () => setSelectedImage((prev) => (prev + 1) % images.length);
  const prevImage = () => setSelectedImage((prev) => (prev - 1 + images.length) % images.length);

  return (
    <section className="py-24 md:py-32 bg-[#f9f7f4]">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-[#c9a227] uppercase tracking-[0.3em] text-sm font-medium">
            Visual Journey
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-[#1a365d] mt-4">
            Gallery
          </h2>
          <p className="text-[#1a365d]/60 mt-4 text-lg">
            Glimpses of paradise awaiting your arrival
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((image, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              onClick={() => openLightbox(idx)}
              className={`relative overflow-hidden rounded-lg cursor-pointer group ${
                idx === 0 || idx === 5 ? 'md:col-span-2 md:row-span-2' : ''
              }`}
            >
              <img
                src={image.src}
                alt={image.title}
                className={`w-full object-cover group-hover:scale-110 transition-transform duration-700 ${
                  idx === 0 || idx === 5 ? 'h-64 md:h-full' : 'h-48'
                }`}
              />
              <div className="absolute inset-0 bg-[#1a365d]/0 group-hover:bg-[#1a365d]/50 transition-colors duration-500 flex items-center justify-center">
                <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 font-serif text-lg">
                  {image.title}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedImage !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
              onClick={closeLightbox}
            >
              <button
                onClick={closeLightbox}
                className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors z-10"
              >
                <X className="w-8 h-8" />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); prevImage(); }}
                className="absolute left-4 md:left-8 text-white/70 hover:text-white transition-colors z-10"
              >
                <ChevronLeft className="w-10 h-10" />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); nextImage(); }}
                className="absolute right-4 md:right-8 text-white/70 hover:text-white transition-colors z-10"
              >
                <ChevronRight className="w-10 h-10" />
              </button>
              <motion.img
                key={selectedImage}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                src={images[selectedImage].src}
                alt={images[selectedImage].title}
                className="max-w-[90vw] max-h-[85vh] object-contain"
                onClick={(e) => e.stopPropagation()}
              />
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white text-center">
                <p className="font-serif text-xl">{images[selectedImage].title}</p>
                <p className="text-white/50 text-sm mt-1">
                  {selectedImage + 1} / {images.length}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}