
import { motion } from 'framer-motion';
import { ArrowRight, Wifi, Wind, Tv, Coffee, Bath } from 'lucide-react';

const rooms = [
  {
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80',
    name: 'Deluxe Room',
    description: 'Elegant comfort with garden views',
    size: '45 sqm',
    price: 'From ₹12,000/night',
  },
  {
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80',
    name: 'Premium Sea View',
    description: 'Wake up to stunning ocean vistas',
    size: '55 sqm',
    price: 'From ₹18,000/night',
  },
  {
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80',
    name: 'Luxury Suite',
    description: 'Spacious living with private balcony',
    size: '75 sqm',
    price: 'From ₹28,000/night',
  },
  {
    image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&q=80',
    name: 'Presidential Villa',
    description: 'Ultimate luxury with private pool',
    size: '120 sqm',
    price: 'From ₹50,000/night',
  },
];

const amenities = [
  { icon: Wifi, label: 'Free Wi-Fi' },
  { icon: Wind, label: 'Air Conditioning' },
  { icon: Tv, label: 'Smart TV' },
  { icon: Coffee, label: 'Mini Bar' },
  { icon: Bath, label: 'Luxury Bath' },
];

export default function RoomsSection() {
  return (
    <section className="py-24 md:py-32 bg-white">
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
            Accommodation
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-[#1a365d] mt-4">
            Rooms & Suites
          </h2>
          <p className="text-[#1a365d]/60 mt-4 text-lg">
            Each room is thoughtfully designed to provide the perfect blend of comfort and luxury
          </p>
        </motion.div>

        {/* Rooms Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {rooms.map((room, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative h-80 overflow-hidden rounded-lg">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-white/70 text-sm">{room.size}</p>
                  <h3 className="font-serif text-2xl text-white mt-1">{room.name}</h3>
                  <p className="text-white/80 text-sm mt-2">{room.description}</p>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-[#c9a227] font-medium">{room.price}</span>
                    <span className="text-white/70 group-hover:text-white transition-colors flex items-center gap-1 text-sm">
                      View Details
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Amenities */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 flex flex-wrap justify-center gap-8 md:gap-16"
        >
          {amenities.map((amenity, idx) => (
            <div key={idx} className="flex flex-col items-center gap-2 text-[#1a365d]/60">
              <amenity.icon className="w-6 h-6" />
              <span className="text-sm">{amenity.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}