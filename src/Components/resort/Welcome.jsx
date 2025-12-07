
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function WelcomeSection() {
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[#c9a227] uppercase tracking-[0.3em] text-sm font-medium">
              Welcome To
            </span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#1a365d] mt-4 leading-tight">
              Caravela Beach Resort
            </h2>
            <p className="text-[#1a365d]/60 mt-6 text-lg leading-relaxed">
              One of the finest '5-Star Deluxe' resorts in Goa, we invite you to experience 
              a slice of our lush green, 23-acre estate. A tropical paradise with powdery 
              white sands, sparkling blue water and the best beach in Goa.
            </p>
            <p className="text-[#1a365d]/60 mt-4 text-lg leading-relaxed">
              Nestled along the pristine Varca Beach, our resort offers an unparalleled 
              blend of traditional Goan hospitality and world-class amenities, ensuring 
              every moment of your stay is nothing short of extraordinary.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-3 mt-8 text-[#c9a227] hover:text-[#1a365d] transition-colors font-medium uppercase tracking-wider text-sm group"
            >
              Know More About Us
              <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </a>
          </motion.div>

          {/* Decorative Image/Art */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/5] relative">
              <img
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80"
                alt="Resort Villa"
                className="w-full h-full object-cover rounded-lg"
              />
              <div className="absolute -bottom-6 -left-6 bg-[#1a365d] text-white p-6 md:p-8 rounded-lg shadow-xl">
                <div className="text-4xl md:text-5xl font-serif">23</div>
                <div className="text-sm uppercase tracking-wider mt-1 opacity-80">Acres of Paradise</div>
              </div>
            </div>
            {/* Decorative element */}
            <div className="absolute -top-4 -right-4 w-24 h-24 border-2 border-[#c9a227] rounded-lg -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}