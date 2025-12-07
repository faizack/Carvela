  
import { motion } from 'framer-motion';
import { ArrowRight, Clock, MapPin } from 'lucide-react';

const restaurants = [
  {
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
    name: 'The Sunset Terrace',
    cuisine: 'International Cuisine',
    description: 'Fine dining with panoramic ocean views and exquisite global flavors',
    hours: '7:00 AM - 11:00 PM',
    location: 'Poolside',
  },
  {
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80',
    name: 'Goan Spice',
    cuisine: 'Local Goan & Indian',
    description: 'Authentic Goan flavors and traditional Indian delicacies',
    hours: '12:00 PM - 11:00 PM',
    location: 'Main Building',
  },
  {
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80',
    name: 'Beach Shack',
    cuisine: 'Seafood & Grills',
    description: 'Fresh catch of the day grilled to perfection by the beach',
    hours: '11:00 AM - Sunset',
    location: 'Beachfront',
  },
];

export default function DiningSection() {
  return (
    <section className="py-24 md:py-32 bg-[#1a365d] text-white">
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
            Culinary Excellence
          </span>
          <h2 className="font-serif text-4xl md:text-5xl mt-4">
            Dining Experiences
          </h2>
          <p className="text-white/60 mt-4 text-lg">
            Embark on a gastronomic journey through our carefully curated restaurants
          </p>
        </motion.div>

        {/* Restaurants */}
        <div className="grid md:grid-cols-3 gap-8">
          {restaurants.map((restaurant, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="group"
            >
              <div className="relative h-72 overflow-hidden rounded-t-lg">
                <img
                  src={restaurant.image}
                  alt={restaurant.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-[#c9a227] text-[#1a365d] px-3 py-1 rounded text-xs font-medium uppercase tracking-wider">
                  {restaurant.cuisine}
                </div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm p-6 rounded-b-lg border border-white/10">
                <h3 className="font-serif text-2xl">{restaurant.name}</h3>
                <p className="text-white/60 mt-2 text-sm leading-relaxed">
                  {restaurant.description}
                </p>
                <div className="flex items-center gap-6 mt-4 text-sm text-white/50">
                  <span className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    {restaurant.hours}
                  </span>
                  <span className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {restaurant.location}
                  </span>
                </div>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 mt-6 text-[#c9a227] hover:text-white transition-colors text-sm font-medium uppercase tracking-wider group/link"
                >
                  View Menu
                  <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Special Dining */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-20 relative rounded-lg overflow-hidden"
        >
          <img
            src="https://images.unsplash.com/photo-1529543544277-750e0c497618?w=1600&q=80"
            alt="Private Dining"
            className="w-full h-64 md:h-80 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1a365d] via-[#1a365d]/80 to-transparent flex items-center">
            <div className="p-8 md:p-12 max-w-xl">
              <span className="text-[#c9a227] uppercase tracking-[0.3em] text-sm font-medium">
                Special Occasions
              </span>
              <h3 className="font-serif text-3xl md:text-4xl mt-4">
                Private Beach Dining
              </h3>
              <p className="text-white/70 mt-4">
                Create unforgettable memories with a romantic candlelit dinner on the beach, 
                under the stars, with a personalized menu crafted just for you.
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-2 mt-6 bg-[#c9a227] text-[#1a365d] px-6 py-3 rounded font-medium hover:bg-white transition-colors"
              >
                Book Now
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}