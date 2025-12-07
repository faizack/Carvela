import { motion } from 'framer-motion';
import PageLayout from '@/Components/resort/PageLayout';
import { UtensilsCrossed, Wine, Coffee, ChefHat } from 'lucide-react';

const diningImages = [
  "https://assets.simplotel.com/simplotel/image/upload/w_5000,h_3333/x_0,y_1389,w_5000,h_1944,r_0,c_crop/q_80,w_1600,dpr_1,f_auto,fl_progressive,c_limit/caravela-beach-resort-goa/IMG_8296_cxc9eb",
  "https://assets.simplotel.com/simplotel/image/upload/w_5000,h_3290/x_1250,y_0,w_2495,h_3290,r_0,c_crop/q_80,w_1600,dpr_1,f_auto,fl_progressive,c_limit/caravela-beach-resort-goa/Lanai_kqyb0r",
  "https://assets.simplotel.com/simplotel/image/upload/x_0,y_0,w_1228,h_853,r_0,c_crop/q_80,w_1600,dpr_1,f_auto,fl_progressive,c_limit/caravela-beach-resort-goa/IMG_8238",
  "https://assets.simplotel.com/simplotel/image/upload/w_5000,h_3335/x_0,y_203,w_5000,h_2816,r_0,c_crop/q_80,w_1600,dpr_1,f_auto,fl_progressive,c_limit/caravela-beach-resort-goa/_P5A7205_edited_tzcd0r",
];

const restaurants = [
  {
    name: 'Lanai',
    description: 'Multi-cuisine restaurant offering international and local Goan delicacies',
    image: diningImages[1],
    cuisine: 'Multi-cuisine',
    timing: '7:00 AM - 11:00 PM',
  },
  {
    name: 'Beach Hut',
    description: 'Casual beachfront dining with fresh seafood and tropical cocktails',
    image: diningImages[2],
    cuisine: 'Seafood & Grill',
    timing: '12:00 PM - 11:00 PM',
  },
  {
    name: 'Castaways',
    description: 'Fine dining experience with ocean views and curated wine selection',
    image: diningImages[3],
    cuisine: 'Fine Dining',
    timing: '7:00 PM - 11:00 PM',
  },
  {
    name: 'Sunset Bar',
    description: 'Relaxed bar atmosphere perfect for evening drinks and light bites',
    image: diningImages[0],
    cuisine: 'Bar & Snacks',
    timing: '5:00 PM - 12:00 AM',
  },
];

export default function Dining() {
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
            src={diningImages[0]}
            alt="Dining"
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
                Dining & Cuisine
              </h1>
              <p className="text-white/90 text-lg md:text-xl max-w-2xl">
                Savor exquisite flavors from around the world in our award-winning restaurants
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Restaurants Section */}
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
              Our Restaurants
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-[#1a365d] mt-4">
              Culinary Excellence
            </h2>
          </motion.div>

          <div className="space-y-16">
            {restaurants.map((restaurant, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.2 }}
                className={`grid md:grid-cols-2 gap-8 items-center ${
                  idx % 2 === 1 ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div className={`${idx % 2 === 1 ? 'md:order-2' : ''}`}>
                  <div className="relative h-96 rounded-lg overflow-hidden group">
                    <img
                      src={restaurant.image}
                      alt={restaurant.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                </div>
                <div className={`${idx % 2 === 1 ? 'md:order-1' : ''}`}>
                  <h3 className="font-serif text-4xl text-[#1a365d] mb-4">{restaurant.name}</h3>
                  <p className="text-[#1a365d]/70 text-lg mb-6">{restaurant.description}</p>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <ChefHat className="w-5 h-5 text-[#c9a227]" />
                      <span className="text-[#1a365d]">{restaurant.cuisine}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <UtensilsCrossed className="w-5 h-5 text-[#c9a227]" />
                      <span className="text-[#1a365d]">{restaurant.timing}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-[#f9f7f4]">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { icon: ChefHat, text: 'Expert Chefs' },
              { icon: Wine, text: 'Wine Selection' },
              { icon: Coffee, text: 'Fresh Brews' },
              { icon: UtensilsCrossed, text: 'Local Ingredients' },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="flex flex-col items-center"
              >
                <item.icon className="w-12 h-12 text-[#c9a227] mb-4" />
                <p className="text-[#1a365d] font-medium">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}

