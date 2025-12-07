import { motion } from 'framer-motion';
import PageLayout from '@/Components/resort/PageLayout';
import { Heart, Camera, UtensilsCrossed, Music } from 'lucide-react';

const weddingImages = [
  "https://assets.simplotel.com/simplotel/image/upload/x_0,y_263,w_1024,h_399,r_0,c_crop/q_80,w_1600,dpr_1,f_auto,fl_progressive,c_limit/caravela-beach-resort-goa---revamp-in-progress/Wedding-Garden-Setup_lpvbh2",
  "https://assets.simplotel.com/simplotel/image/upload/x_88,y_0,w_825,h_563,r_0,c_crop/q_80,w_1600,dpr_1,f_auto,fl_progressive,c_limit/caravela-beach-resort-goa---revamp-in-progress/wedding-newimg2_erqofl",
  "https://assets.simplotel.com/simplotel/image/upload/x_229,y_0,w_1314,h_912,r_0,c_crop/q_80,w_1600,dpr_1,f_auto,fl_progressive,c_limit/caravela-beach-resort-goa/wedding_img_66026cec",
  "https://assets.simplotel.com/simplotel/image/upload/x_0,y_134,w_1279,h_720,r_0,c_crop/q_80,w_1600,dpr_1,f_auto,fl_progressive,c_limit/caravela-beach-resort-goa/9_-_Beach_Wedding_Setup_imloi8",
];

const weddingServices = [
  { icon: Heart, title: 'Beach Weddings', description: 'Romantic ceremonies by the ocean' },
  { icon: Camera, title: 'Photography', description: 'Professional wedding photography' },
  { icon: UtensilsCrossed, title: 'Catering', description: 'Exquisite wedding menus' },
  { icon: Music, title: 'Entertainment', description: 'Live music and DJ services' },
];

export default function Weddings() {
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
            src={weddingImages[0]}
            alt="Weddings"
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
                Weddings
              </h1>
              <p className="text-white/90 text-lg md:text-xl max-w-2xl">
                Celebrate your special day in paradise with our bespoke wedding services
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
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
              Wedding Venues
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-[#1a365d] mt-4">
              Your Dream Wedding
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {weddingImages.slice(1).map((img, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="relative h-96 rounded-lg overflow-hidden group"
              >
                <img
                  src={img}
                  alt={`Wedding ${idx + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </motion.div>
            ))}
          </div>

          {/* Services */}
          <div className="grid md:grid-cols-4 gap-8">
            {weddingServices.map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="text-center"
              >
                <service.icon className="w-12 h-12 text-[#c9a227] mx-auto mb-4" />
                <h3 className="font-serif text-xl text-[#1a365d] mb-2">{service.title}</h3>
                <p className="text-[#1a365d]/70">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}

