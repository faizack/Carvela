import  { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

const spotlightItems = [
  {
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80',
    title: 'Advanced Purchase',
    description: 'Book your stay in advance and treat yourself to a staycation with gorgeous ocean views, clean air, green lawns and delicious meals.',
  },
  {
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&q=80',
    title: 'Cocktail Making Class',
    description: 'Live the exciting life of a bartender! Shake, stir, pour and enjoy the fascinating experience of making your own cocktails.',
  },
  {
    image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80',
    title: 'Stay More Save More',
    description: 'Book your stay with us for 3 nights or more and enjoy exclusive savings on your tropical getaway.',
  },
  {
    image: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&q=80',
    title: 'Book Direct & Save 15%',
    description: 'Book directly through our website and get a discount of up to 15% on the best available rates!',
  },
];

export default function SpotlightSection() {
  const [current, setCurrent] = useState(0);
  const itemsPerView = 3;

  const next = () => {
    setCurrent((prev) => Math.min(prev + 1, spotlightItems.length - itemsPerView));
  };

  const prev = () => {
    setCurrent((prev) => Math.max(prev - 1, 0));
  };

  return (
    <section className="py-24 md:py-32 bg-[#f9f7f4]">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between mb-12"
        >
          <div>
            <span className="text-[#c9a227] uppercase tracking-[0.3em] text-sm font-medium">
              Exclusive Offers
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-[#1a365d] mt-2">
              In The Spotlight
            </h2>
          </div>
          <div className="hidden md:flex gap-2">
            <button
              onClick={prev}
              disabled={current === 0}
              className="p-3 border border-[#1a365d]/20 rounded-full hover:bg-[#1a365d] hover:text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={next}
              disabled={current >= spotlightItems.length - itemsPerView}
              className="p-3 border border-[#1a365d]/20 rounded-full hover:bg-[#1a365d] hover:text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>

        {/* Carousel */}
        <div className="overflow-hidden">
          <motion.div
            className="flex gap-6"
            animate={{ x: `-${current * (100 / itemsPerView + 2)}%` }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            {spotlightItems.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="min-w-[100%] md:min-w-[calc(33.333%-1rem)] group"
              >
                <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-500">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-xl text-[#1a365d] mb-3">
                      {item.title}
                    </h3>
                    <p className="text-[#1a365d]/60 text-sm leading-relaxed mb-4">
                      {item.description}
                    </p>
                    <a
                      href="#"
                      className="inline-flex items-center gap-2 text-[#c9a227] hover:text-[#1a365d] transition-colors text-sm font-medium uppercase tracking-wider group/link"
                    >
                      Enquire
                      <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Mobile Navigation */}
        <div className="flex md:hidden justify-center gap-2 mt-8">
          {spotlightItems.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`w-2 h-2 rounded-full transition-all ${
                idx === current ? 'bg-[#c9a227] w-6' : 'bg-[#1a365d]/20'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}