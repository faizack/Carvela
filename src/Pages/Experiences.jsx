import { motion } from 'framer-motion';
import PageLayout from '@/Components/resort/PageLayout';
import { Waves, Camera, UtensilsCrossed, Sparkles } from 'lucide-react';

const experienceImages = [
  "https://assets.simplotel.com/simplotel/image/upload/w_5000,h_3333/x_0,y_1058,w_5000,h_1944,r_0,c_crop/q_80,w_1600,dpr_1,f_auto,fl_progressive,c_limit/caravela-beach-resort-goa/IMG_9485_(1)",
  "https://assets.simplotel.com/simplotel/image/upload/w_5000,h_3335/x_0,y_261,w_5000,h_2813,r_0,c_crop/q_80,w_1600,dpr_1,f_auto,fl_progressive,c_limit/caravela-beach-resort-goa/_P5A5349_EDIT",
  "https://assets.simplotel.com/simplotel/image/upload/w_5000,h_3335/x_1848,y_0,w_2380,h_3336,r_0,c_crop/q_80,w_1600,dpr_1,f_auto,fl_progressive,c_limit/caravela-beach-resort-goa/_P5A8483",
  "https://assets.simplotel.com/simplotel/image/upload/x_1038,y_0,w_1884,h_2640,r_0,c_crop/q_80,w_1600,dpr_1,f_auto,fl_progressive,c_limit/caravela-beach-resort-goa/INSTA_TOUR_wy55sh",
];

const experiences = [
  {
    title: 'Water Sports',
    description: 'Enjoy thrilling water activities including jet skiing, parasailing, and banana boat rides',
    image: experienceImages[2],
    icon: Waves,
  },
  {
    title: 'Spa & Wellness',
    description: 'Rejuvenate with traditional Ayurvedic treatments and modern spa therapies',
    image: experienceImages[1],
    icon: Sparkles,
  },
  {
    title: 'Culinary Experiences',
    description: 'Join cooking classes and learn to prepare authentic Goan cuisine',
    image: experienceImages[3],
    icon: UtensilsCrossed,
  },
  {
    title: 'Photography Tours',
    description: 'Capture stunning sunsets and scenic beauty with guided photography sessions',
    image: experienceImages[0],
    icon: Camera,
  },
];

export default function Experiences() {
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
            src={experienceImages[0]}
            alt="Experiences"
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
                Experiences
              </h1>
              <p className="text-white/90 text-lg md:text-xl max-w-2xl">
                Create unforgettable memories with our curated experiences and activities
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Experiences Grid */}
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
              Activities
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-[#1a365d] mt-4">
              Unforgettable Moments
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {experiences.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="relative h-96 rounded-lg overflow-hidden group"
              >
                <img
                  src={exp.image}
                  alt={exp.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a365d]/90 via-[#1a365d]/50 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-end p-8">
                  <exp.icon className="w-12 h-12 text-[#c9a227] mb-4" />
                  <h3 className="font-serif text-3xl text-white mb-2">{exp.title}</h3>
                  <p className="text-white/90">{exp.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}

