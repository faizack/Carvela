import  { useState } from 'react';
import { Calendar, Users, ChevronDown, Gift } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { motion } from 'framer-motion';

export default function BookingWidget() {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [promoCode, setPromoCode] = useState('');

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="relative z-30 -mt-24 mx-4 md:mx-auto max-w-6xl"
    >
      <div className="bg-white rounded-lg shadow-2xl overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-6 divide-y md:divide-y-0 md:divide-x divide-gray-100">
          {/* Check In */}
          <div className="p-4 md:p-6">
            <label className="text-xs uppercase tracking-wider text-[#1a365d]/60 font-medium">Check In</label>
            <div className="mt-2 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-[#c9a227]" />
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full text-[#1a365d] font-medium focus:outline-none"
              />
            </div>
          </div>

          {/* Check Out */}
          <div className="p-4 md:p-6">
            <label className="text-xs uppercase tracking-wider text-[#1a365d]/60 font-medium">Check Out</label>
            <div className="mt-2 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-[#c9a227]" />
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full text-[#1a365d] font-medium focus:outline-none"
              />
            </div>
          </div>

          {/* Adults */}
          <div className="p-4 md:p-6">
            <label className="text-xs uppercase tracking-wider text-[#1a365d]/60 font-medium">Adults</label>
            <div className="mt-2 flex items-center gap-2">
              <Users className="w-5 h-5 text-[#c9a227]" />
              <select
                value={adults}
                onChange={(e) => setAdults(Number(e.target.value))}
                className="w-full text-[#1a365d] font-medium focus:outline-none appearance-none bg-transparent cursor-pointer"
              >
                {[1, 2, 3, 4].map(n => (
                  <option key={n} value={n}>{n} Adult{n > 1 ? 's' : ''}</option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </div>
          </div>

          {/* Children */}
          <div className="p-4 md:p-6">
            <label className="text-xs uppercase tracking-wider text-[#1a365d]/60 font-medium">Children</label>
            <div className="mt-2 flex items-center gap-2">
              <Users className="w-5 h-5 text-[#c9a227]" />
              <select
                value={children}
                onChange={(e) => setChildren(Number(e.target.value))}
                className="w-full text-[#1a365d] font-medium focus:outline-none appearance-none bg-transparent cursor-pointer"
              >
                {[0, 1, 2].map(n => (
                  <option key={n} value={n}>{n} Child{n !== 1 ? 'ren' : ''}</option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </div>
          </div>

          {/* Promo Code */}
          <div className="p-4 md:p-6">
            <label className="text-xs uppercase tracking-wider text-[#1a365d]/60 font-medium">Promo Code</label>
            <div className="mt-2 flex items-center gap-2">
              <Gift className="w-5 h-5 text-[#c9a227]" />
              <input
                type="text"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                placeholder="Enter code"
                className="w-full text-[#1a365d] font-medium focus:outline-none placeholder:text-gray-300"
              />
            </div>
          </div>

          {/* Book Button */}
          <div className="p-4 md:p-6 flex items-center justify-center bg-[#1a365d]">
            <Button className="w-full h-full bg-transparent hover:bg-white/10 text-white font-medium uppercase tracking-wider">
              Book Now
            </Button>
          </div>
        </div>

        {/* Why Book Direct Banner */}
        <div className="bg-[#f9f7f4] px-6 py-4 flex flex-wrap items-center justify-center gap-4 md:gap-8 text-sm">
          <span className="text-[#c9a227] font-semibold uppercase tracking-wider">Why Book Direct?</span>
          <span className="text-[#1a365d]/70">✓ Free Wi-Fi</span>
          <span className="text-[#1a365d]/70">✓ Complimentary Breakfast</span>
          <span className="text-[#1a365d]/70">✓ Best Rate Guarantee</span>
          <span className="text-[#1a365d]/70">✓ Early Check-in</span>
        </div>
      </div>
    </motion.div>
  );
}