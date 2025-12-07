import { motion } from 'framer-motion';
import PageLayout from '@/Components/resort/PageLayout';
import { Users, Calendar, Briefcase, Award } from 'lucide-react';

const eventImages = [
  "https://assets.simplotel.com/simplotel/image/upload/x_0,y_170,w_611,h_343,r_0,c_crop/q_80,w_1600,dpr_1,f_auto,fl_progressive,c_limit/caravela-beach-resort-goa/Event-Garden-Setup_eiaiiq",
  "https://assets.simplotel.com/simplotel/image/upload/x_10,y_0,w_844,h_475,r_0,c_crop/q_80,w_900,dpr_1,f_auto,fl_progressive,c_limit/caravela-beach-resort-goa/Conference-bg_cpgxcs",
  "https://assets.simplotel.com/simplotel/image/upload/x_306,y_0,w_888,h_500,r_0,c_crop/q_80,w_900,dpr_1,f_auto,fl_progressive,c_limit/caravela-beach-resort-goa/meetings-event_q72vpn",
];

const eventTypes = [
  {
    title: 'Corporate Events',
    description: 'Professional meeting spaces with state-of-the-art facilities',
    image: eventImages[1],
    icon: Briefcase,
  },
  {
    title: 'Conferences',
    description: 'Spacious conference halls for seminars and workshops',
    image: eventImages[2],
    icon: Users,
  },
  {
    title: 'Garden Events',
    description: 'Beautiful outdoor venues for celebrations and gatherings',
    image: eventImages[0],
    icon: Calendar,
  },
];

export default function Events() {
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
            src={eventImages[0]}
            alt="Events"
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
                Events & Meetings
              </h1>
              <p className="text-white/90 text-lg md:text-xl max-w-2xl">
                Host memorable events in our versatile venues with world-class amenities
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Event Types */}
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
              Venues
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-[#1a365d] mt-4">
              Perfect for Every Occasion
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {eventTypes.map((event, idx) => (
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
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="p-6">
                  <event.icon className="w-10 h-10 text-[#c9a227] mb-4" />
                  <h3 className="font-serif text-2xl text-[#1a365d] mb-2">{event.title}</h3>
                  <p className="text-[#1a365d]/70">{event.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-[#f9f7f4]">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { icon: Users, text: 'Up to 500 Guests' },
              { icon: Award, text: 'Award Winning' },
              { icon: Calendar, text: 'Flexible Dates' },
              { icon: Briefcase, text: 'Business Facilities' },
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

