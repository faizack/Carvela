import { motion } from 'framer-motion';
import PageLayout from '@/Components/resort/PageLayout';
import { Button } from '@/components/ui/button';
import { Bed, Users, Wifi, Coffee } from 'lucide-react';

const roomImages = [
  "https://assets.simplotel.com/simplotel/image/upload/x_0,y_189,w_2048,h_1153,r_0,c_crop/q_80,w_1600,dpr_1,f_auto,fl_progressive,c_limit/caravela-beach-resort-goa/Presidential_Villa_Living_Room_05_duktci",
  "https://assets.simplotel.com/simplotel/image/upload/x_89,y_0,w_1422,h_800,r_0,c_crop/q_80,w_1600,dpr_1,f_auto,fl_progressive,c_limit/caravela-beach-resort-goa/familyvila-img1_htbxji",
  "https://assets.simplotel.com/simplotel/image/upload/w_5000,h_3335/x_0,y_261,w_5000,h_2813,r_0,c_crop/q_80,w_1600,dpr_1,f_auto,fl_progressive,c_limit/caravela-beach-resort-goa/2_Bedroom_Garden_Villa_1",
  "https://assets.simplotel.com/simplotel/image/upload/w_5000,h_3335/x_0,y_261,w_5000,h_2813,r_0,c_crop/q_80,w_1600,dpr_1,f_auto,fl_progressive,c_limit/caravela-beach-resort-goa/Deluxe_Suite_6_vrazxg",
  "https://assets.simplotel.com/simplotel/image/upload/w_5000,h_3335/x_0,y_261,w_5000,h_2813,r_0,c_crop/q_80,w_1600,dpr_1,f_auto,fl_progressive,c_limit/caravela-beach-resort-goa/Ocean_front_view_3_ackh4z",
  "https://assets.simplotel.com/simplotel/image/upload/x_0,y_52,w_1000,h_563,r_0,c_crop/q_80,w_1600,dpr_1,f_auto,fl_progressive,c_limit/caravela-beach-resort-goa/Deluxe_Room_3_z1wbho",
];

const roomTypes = [
  {
    title: 'Presidential Villa',
    description: 'Luxurious 3-bedroom villa with private pool and ocean views',
    image: roomImages[0],
    features: ['3 Bedrooms', 'Private Pool', 'Ocean View', 'Butler Service'],
  },
  {
    title: 'Family Villa',
    description: 'Spacious 2-bedroom villa perfect for families',
    image: roomImages[1],
    features: ['2 Bedrooms', 'Garden View', 'Living Area', 'Kitchenette'],
  },
  {
    title: 'Garden Villa',
    description: 'Elegant villa surrounded by lush tropical gardens',
    image: roomImages[2],
    features: ['2 Bedrooms', 'Garden View', 'Private Terrace', 'Minibar'],
  },
  {
    title: 'Deluxe Suite',
    description: 'Sophisticated suite with modern amenities',
    image: roomImages[3],
    features: ['1 Bedroom', 'Ocean View', 'Balcony', 'Work Desk'],
  },
  {
    title: 'Ocean Front Room',
    description: 'Stunning room with direct ocean views',
    image: roomImages[4],
    features: ['Ocean View', 'Balcony', 'King Bed', 'Bathroom'],
  },
  {
    title: 'Deluxe Room',
    description: 'Comfortable room with garden or pool view',
    image: roomImages[5],
    features: ['Garden/Pool View', 'Queen Bed', 'Modern Amenities', 'WiFi'],
  },
];

export default function Rooms() {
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
            src="https://assets.simplotel.com/simplotel/image/upload/x_0,y_0,w_2474,h_963,r_0,c_crop/q_80,w_1600,dpr_1,f_auto,fl_progressive,c_limit/caravela-beach-resort-goa-(revamp-in-progress)/caravela_beach_reasort_goa_images_28_nhwlv4"
            alt="Rooms"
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
                Our Rooms & Suites
              </h1>
              <p className="text-white/90 text-lg md:text-xl max-w-2xl">
                Experience luxury and comfort in our beautifully designed accommodations
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Rooms Grid */}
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
              Accommodations
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-[#1a365d] mt-4">
              Choose Your Perfect Stay
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {roomTypes.map((room, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-500 group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-2xl text-[#1a365d] mb-2">{room.title}</h3>
                  <p className="text-[#1a365d]/70 mb-4">{room.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {room.features.map((feature, fIdx) => (
                      <span
                        key={fIdx}
                        className="text-xs px-3 py-1 bg-[#f9f7f4] text-[#1a365d] rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                  <Button className="w-full bg-[#1a365d] hover:bg-[#1a365d]/90 text-white">
                    View Details
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities Section */}
      <section className="py-16 bg-[#f9f7f4]">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { icon: Bed, text: 'Luxury Bedding' },
              { icon: Wifi, text: 'Free WiFi' },
              { icon: Coffee, text: 'Coffee Maker' },
              { icon: Users, text: '24/7 Service' },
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

