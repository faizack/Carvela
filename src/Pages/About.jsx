import { motion } from 'framer-motion';
import PageLayout from '@/Components/resort/PageLayout';
import { Award, MapPin, Users, Heart } from 'lucide-react';

const aboutImages = [
  "https://assets.simplotel.com/simplotel/image/upload/w_5000,h_4016/x_0,y_966,w_5000,h_2816,r_0,c_crop/q_80,w_1600,dpr_1,f_auto,fl_progressive,c_limit/caravela-beach-resort-goa/Aerial_Golf_Panorama_2022",
  "https://assets.simplotel.com/simplotel/image/upload/w_5000,h_3335/x_0,y_261,w_5000,h_2813,r_0,c_crop/q_80,w_1600,dpr_1,f_auto,fl_progressive,c_limit/caravela-beach-resort-goa/_P5A5626_final_edited",
];

const highlights = [
  { icon: Award, title: '5-Star Deluxe', description: 'Award-winning luxury resort' },
  { icon: MapPin, title: '23 Acres', description: 'Sprawling beachfront property' },
  { icon: Users, title: 'Premium Service', description: 'Dedicated hospitality team' },
  { icon: Heart, title: 'Goan Heritage', description: 'Authentic local experiences' },
];

export default function About() {
  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] overflow-hidden">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
        >
          <img
            src={aboutImages[0]}
            alt="About"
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
                About Us
              </h1>
              <p className="text-white/90 text-lg md:text-xl max-w-2xl">
                Discover the story behind Caravela Beach Resort
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-[#c9a227] uppercase tracking-[0.3em] text-sm font-medium">
                Our Story
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-[#1a365d] mt-4 mb-6">
                A Tropical Paradise
              </h2>
              <p className="text-[#1a365d]/70 text-lg leading-relaxed mb-4">
                Nestled along the pristine Varca Beach in Goa, Caravela Beach Resort is one of 
                the finest 5-Star Deluxe resorts in the region. Our 23-acre estate offers a 
                perfect blend of traditional Goan hospitality and world-class amenities.
              </p>
              <p className="text-[#1a365d]/70 text-lg leading-relaxed">
                With powdery white sands, sparkling blue waters, and lush tropical gardens, 
                we invite you to experience a slice of paradise where every moment is crafted 
                to perfection.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-96 rounded-lg overflow-hidden"
            >
              <img
                src={aboutImages[1]}
                alt="Resort"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

          {/* Highlights */}
          <div className="grid md:grid-cols-4 gap-8">
            {highlights.map((highlight, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="text-center"
              >
                <highlight.icon className="w-12 h-12 text-[#c9a227] mx-auto mb-4" />
                <h3 className="font-serif text-xl text-[#1a365d] mb-2">{highlight.title}</h3>
                <p className="text-[#1a365d]/70">{highlight.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}

