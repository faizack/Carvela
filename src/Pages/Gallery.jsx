import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageLayout from '@/Components/resort/PageLayout';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

// Using images from the extracted gallery data
const galleryImages = [
  "https://assets.simplotel.com/simplotel/image/upload/x_0,y_159,w_1600,h_899,r_0,c_crop/q_80,w_900,dpr_1,f_auto,fl_progressive,c_limit/caravela-beach-resort-goa/Room-271-garden-room-view-bg_wkjdbj",
  "https://assets.simplotel.com/simplotel/image/upload/x_111,y_0,w_1778,h_1000,r_0,c_crop/q_80,w_900,dpr_1,f_auto,fl_progressive,c_limit/caravela-beach-resort-goa/Deluxe-view01_1_o3joli",
  "https://assets.simplotel.com/simplotel/image/upload/x_89,y_0,w_1422,h_800,r_0,c_crop/q_80,w_900,dpr_1,f_auto,fl_progressive,c_limit/caravela-beach-resort-goa/pool-view01_nsdbkj",
  "https://assets.simplotel.com/simplotel/image/upload/x_89,y_0,w_1422,h_800,r_0,c_crop/q_80,w_900,dpr_1,f_auto,fl_progressive,c_limit/caravela-beach-resort-goa/familyvila-img1_teuytz",
  "https://assets.simplotel.com/simplotel/image/upload/x_89,y_0,w_1422,h_800,r_0,c_crop/q_80,w_900,dpr_1,f_auto,fl_progressive,c_limit/caravela-beach-resort-goa/presidential-villa01_rjfncu",
  "https://assets.simplotel.com/simplotel/image/upload/x_111,y_0,w_1778,h_1000,r_0,c_crop/q_80,w_900,dpr_1,f_auto,fl_progressive,c_limit/caravela-beach-resort-goa/ocean-view01_xz99nk",
  "https://assets.simplotel.com/simplotel/image/upload/x_111,y_0,w_1778,h_1000,r_0,c_crop/q_80,w_900,dpr_1,f_auto,fl_progressive,c_limit/caravela-beach-resort-goa/deluxe-suite01_eks1sy",
  "https://assets.simplotel.com/simplotel/image/upload/w_5000,h_3333/x_0,y_260,w_5000,h_2813,r_0,c_crop/q_80,w_900,dpr_1,f_auto,fl_progressive,c_limit/caravela-beach-resort-goa/Castaways_ykcnz7",
  "https://assets.simplotel.com/simplotel/image/upload/w_5000,h_3290/x_0,y_239,w_5000,h_2812,r_0,c_crop/q_80,w_900,dpr_1,f_auto,fl_progressive,c_limit/caravela-beach-resort-goa/Lanai_kqyb0r",
  "https://assets.simplotel.com/simplotel/image/upload/x_0,y_140,w_1200,h_675,r_0,c_crop/q_80,w_900,dpr_1,f_auto,fl_progressive,c_limit/caravela-beach-resort-goa/IslandBar-big_1_kvbdmg",
  "https://assets.simplotel.com/simplotel/image/upload/x_0,y_57,w_1100,h_619,r_0,c_crop/q_80,w_900,dpr_1,f_auto,fl_progressive,c_limit/caravela-beach-resort-goa/Beach-Shack_lcuxai",
  "https://assets.simplotel.com/simplotel/image/upload/x_0,y_68,w_1300,h_731,r_0,c_crop/q_80,w_900,dpr_1,f_auto,fl_progressive,c_limit/caravela-beach-resort-goa/Banque3_dfplb6",
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  const openLightbox = (idx) => setSelectedImage(idx);
  const closeLightbox = () => setSelectedImage(null);
  const nextImage = () => setSelectedImage((prev) => (prev + 1) % galleryImages.length);
  const prevImage = () => setSelectedImage((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative h-[50vh] overflow-hidden">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
        >
          <img
            src={galleryImages[0]}
            alt="Gallery"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a365d]/80 to-transparent" />
        </motion.div>
        <div className="relative z-10 h-full flex items-end">
          <div className="max-w-6xl mx-auto px-4 pb-16 w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <h1 className="font-serif text-5xl md:text-7xl text-white mb-4">
                Gallery
              </h1>
              <p className="text-white/90 text-lg md:text-xl max-w-2xl">
                Explore the beauty of Caravela Beach Resort through our photo gallery
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <span className="text-[#c9a227] uppercase tracking-[0.3em] text-sm font-medium">
              Visual Journey
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-[#1a365d] mt-4">
              Moments Captured
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {galleryImages.map((image, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                onClick={() => openLightbox(idx)}
                className={`relative overflow-hidden rounded-lg cursor-pointer group ${
                  idx === 0 || idx === 4 ? 'md:col-span-2 md:row-span-2' : ''
                }`}
              >
                <img
                  src={image}
                  alt={`Gallery ${idx + 1}`}
                  className={`w-full object-cover group-hover:scale-110 transition-transform duration-700 ${
                    idx === 0 || idx === 4 ? 'h-64 md:h-full' : 'h-48'
                  }`}
                />
                <div className="absolute inset-0 bg-[#1a365d]/0 group-hover:bg-[#1a365d]/50 transition-colors duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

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
              src={galleryImages[selectedImage]}
              alt={`Gallery ${selectedImage + 1}`}
              className="max-w-[90vw] max-h-[85vh] object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </PageLayout>
  );
}

