import { motion } from 'framer-motion';
import PageLayout from '@/Components/resort/PageLayout';
import { Button } from '@/components/ui/button';
import { Gift, Calendar, Star, Percent } from 'lucide-react';

const offers = [
  {
    title: 'Early Bird Special',
    description: 'Book 30 days in advance and save up to 25% on your stay',
    discount: '25% OFF',
    validUntil: 'Valid until Dec 31, 2024',
    icon: Calendar,
  },
  {
    title: 'Honeymoon Package',
    description: 'Romantic getaway with complimentary breakfast and spa treatment',
    discount: 'Special Rate',
    validUntil: 'Available year-round',
    icon: Star,
  },
  {
    title: 'Family Package',
    description: 'Perfect for families with kids - includes activities and meals',
    discount: '20% OFF',
    validUntil: 'Valid until Mar 31, 2025',
    icon: Gift,
  },
  {
    title: 'Weekend Getaway',
    description: 'Relaxing weekend escape with late checkout and dining credits',
    discount: '15% OFF',
    validUntil: 'Valid on weekends',
    icon: Percent,
  },
];

export default function Offers() {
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
            src="https://assets.simplotel.com/simplotel/image/upload/w_5000,h_3333/x_0,y_260,w_5000,h_2813,r_0,c_crop/q_80,w_1600,dpr_1,f_auto,fl_progressive,c_limit/caravela-beach-resort-goa/217B8115_final_edit_23_nizgst"
            alt="Offers"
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
                Special Offers
              </h1>
              <p className="text-white/90 text-lg md:text-xl max-w-2xl">
                Discover exclusive deals and packages for your perfect getaway
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Offers Grid */}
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
              Exclusive Deals
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-[#1a365d] mt-4">
              Limited Time Offers
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {offers.map((offer, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-500 border-2 border-[#f9f7f4]"
              >
                <div className="p-8">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-[#f9f7f4] rounded-lg">
                        <offer.icon className="w-8 h-8 text-[#c9a227]" />
                      </div>
                      <div>
                        <h3 className="font-serif text-2xl text-[#1a365d] mb-1">{offer.title}</h3>
                        <span className="text-sm text-[#c9a227] font-medium">{offer.discount}</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-[#1a365d]/70 mb-6">{offer.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#1a365d]/60">{offer.validUntil}</span>
                    <Button className="bg-[#1a365d] hover:bg-[#1a365d]/90 text-white">
                      Book Now
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[#f9f7f4]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-serif text-3xl md:text-4xl text-[#1a365d] mb-4">
              Don't Miss Out on These Exclusive Offers
            </h2>
            <p className="text-[#1a365d]/70 text-lg mb-8">
              Contact our reservations team for more information and to book your stay
            </p>
            <Button size="lg" className="bg-[#1a365d] hover:bg-[#1a365d]/90 text-white">
              Contact Reservations
            </Button>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}

