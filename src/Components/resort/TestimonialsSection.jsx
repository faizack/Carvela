import  { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    text: "An absolutely magical experience! The staff went above and beyond to make our honeymoon unforgettable. The beachfront dining was out of this world.",
    author: "Sarah & James Mitchell",
    location: "London, UK",
    rating: 5,
  },
  {
    text: "The best resort we've ever stayed at. Impeccable service, stunning views, and the spa treatments were divine. We're already planning our return visit.",
    author: "Priya Sharma",
    location: "Mumbai, India",
    rating: 5,
  },
  {
    text: "From the moment we arrived, we felt like royalty. The attention to detail is extraordinary. A true paradise that exceeded all expectations.",
    author: "Michael & Anna Weber",
    location: "Berlin, Germany",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 md:py-32 bg-white relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80"
          alt="Background"
          className="w-full h-full object-cover opacity-10"
        />
      </div>

      <div className="max-w-4xl mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <Quote className="w-16 h-16 text-[#c9a227]/30 mx-auto mb-8" />
          
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex justify-center gap-1 mb-6">
                {[...Array(testimonials[current].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#c9a227] text-[#c9a227]" />
                ))}
              </div>
              <p className="font-serif text-2xl md:text-3xl text-[#1a365d] leading-relaxed italic">
                &quot;{testimonials[current].text}&quot;
              </p>
              <div className="mt-8">
                <p className="font-medium text-[#1a365d]">{testimonials[current].author}</p>
                <p className="text-[#1a365d]/50 text-sm mt-1">{testimonials[current].location}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots */}
          <div className="flex justify-center gap-3 mt-10">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrent(idx)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  idx === current ? 'bg-[#c9a227] w-8' : 'bg-[#1a365d]/20 hover:bg-[#1a365d]/40'
                }`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}