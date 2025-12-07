import { motion } from 'framer-motion';
import { Waves, TreePalm, Sparkles, Dumbbell, Gamepad2, Heart } from 'lucide-react';

const experiences = [
  {
    icon: Waves,
    title: 'Swimming Pool',
    description: 'Dive into our stunning infinity pool overlooking the Arabian Sea',
  },
  {
    icon: TreePalm,
    title: 'Private Beach',
    description: 'Exclusive access to pristine Varca Beach with sun loungers',
  },
  {
    icon: Sparkles,
    title: 'Spa & Wellness',
    description: 'Rejuvenate with traditional Ayurvedic treatments and massages',
  },
  {
    icon: Dumbbell,
    title: 'Fitness Center',
    description: 'State-of-the-art equipment for your workout routines',
  },
  {
    icon: Gamepad2,
    title: 'Activities',
    description: 'Water sports, yoga sessions, and cultural experiences',
  },
  {
    icon: Heart,
    title: 'Weddings & Events',
    description: 'Create magical moments in our stunning venues',
  },
];

export default function ExperiencesSection() {
  return (
    <section className="py-24 md:py-32 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#c9a227] rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#1a365d] rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-[#c9a227] uppercase tracking-[0.3em] text-sm font-medium">
            Resort Amenities
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-[#1a365d] mt-4">
            Experiences & Activities
          </h2>
          <p className="text-[#1a365d]/60 mt-4 text-lg">
            Discover a world of leisure and recreation at our award-winning resort
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group bg-[#f9f7f4] rounded-lg p-8 hover:bg-[#1a365d] transition-colors duration-500 cursor-pointer"
            >
              <div className="w-14 h-14 bg-[#c9a227]/10 group-hover:bg-[#c9a227] rounded-full flex items-center justify-center transition-colors duration-500">
                <exp.icon className="w-7 h-7 text-[#c9a227] group-hover:text-[#1a365d] transition-colors duration-500" />
              </div>
              <h3 className="font-serif text-xl text-[#1a365d] group-hover:text-white mt-6 transition-colors duration-500">
                {exp.title}
              </h3>
              <p className="text-[#1a365d]/60 group-hover:text-white/70 mt-3 text-sm leading-relaxed transition-colors duration-500">
                {exp.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}