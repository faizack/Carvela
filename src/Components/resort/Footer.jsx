
import { MapPin, Phone, Mail, Facebook, Instagram, Linkedin, ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#1a365d] text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-12 gap-12">
          {/* Logo */}
          <div className="md:col-span-3">
            <img
              src="https://assets.simplotel.com/simplotel/image/upload/q_90,fl_progressive,w_355,f_auto,c_limit/caravela-beach-resort-goa-(revamp-in-progress)/CBR_RED_ib4b6z_hd"
              alt="Caravela Beach Resort"
              className="h-16 w-auto mb-8 brightness-0 invert"
            />
          </div>

          {/* Resort Information */}
          <div className="md:col-span-3">
            <h4 className="font-medium uppercase tracking-wider text-sm mb-6">Resort Information</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-white/60 hover:text-[#c9a227] transition-colors text-sm">Sitemap</a></li>
              <li><a href="#" className="text-white/60 hover:text-[#c9a227] transition-colors text-sm">Contact Us</a></li>
              <li><a href="#" className="text-white/60 hover:text-[#c9a227] transition-colors text-sm">Photo Gallery</a></li>
              <li><a href="#" className="text-white/60 hover:text-[#c9a227] transition-colors text-sm">Getting to Caravela</a></li>
            </ul>
          </div>

          {/* Terms & Conditions */}
          <div className="md:col-span-3">
            <h4 className="font-medium uppercase tracking-wider text-sm mb-6">Terms & Conditions</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-white/60 hover:text-[#c9a227] transition-colors text-sm">GDPR Privacy Policy</a></li>
              <li><a href="#" className="text-white/60 hover:text-[#c9a227] transition-colors text-sm">Booking & Cancellation</a></li>
            </ul>
          </div>

          {/* Corporate Information */}
          <div className="md:col-span-3">
            <h4 className="font-medium uppercase tracking-wider text-sm mb-6">Corporate Information</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-white/60 hover:text-[#c9a227] transition-colors text-sm">Investor Relations</a></li>
              <li><a href="#" className="text-white/60 hover:text-[#c9a227] transition-colors text-sm">CSR</a></li>
              <li><a href="#" className="text-white/60 hover:text-[#c9a227] transition-colors text-sm">Careers</a></li>
              <li><a href="#" className="text-white/60 hover:text-[#c9a227] transition-colors text-sm">Media</a></li>
              <li><a href="#" className="text-white/60 hover:text-[#c9a227] transition-colors text-sm">Annual Report</a></li>
            </ul>
          </div>
        </div>

        {/* Get In Touch - Social Media */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <h4 className="font-medium uppercase tracking-wider text-sm mb-6">Get In Touch</h4>
          <div className="flex gap-4">
            <a href="https://www.tripadvisor.in/Hotel_Review-g1096236-d306969-Reviews-Caravela_Beach_Resort-Varca_Salcette_South_Goa_District_Goa.html" target="_blank" rel="noopener noreferrer" className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center hover:border-[#c9a227] hover:text-[#c9a227] transition-colors">
              <ExternalLink className="w-4 h-4" />
            </a>
            <a href="https://www.facebook.com/caravelabeachresort" target="_blank" rel="noopener noreferrer" className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center hover:border-[#c9a227] hover:text-[#c9a227] transition-colors">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="https://www.instagram.com/caravelabeachresort/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center hover:border-[#c9a227] hover:text-[#c9a227] transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="https://www.linkedin.com/company/caravela-beach-resort/?viewAsMember=true" target="_blank" rel="noopener noreferrer" className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center hover:border-[#c9a227] hover:text-[#c9a227] transition-colors">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="https://maps.app.goo.gl/34byffm6XJnJJacq5" target="_blank" rel="noopener noreferrer" className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center hover:border-[#c9a227] hover:text-[#c9a227] transition-colors">
              <MapPin className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Address */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <h4 className="font-medium uppercase tracking-wider text-sm mb-6">Hotel Address</h4>
          <p className="text-white/60 text-sm mb-4">
            Varca Beach, Fatrade, Margao, Goa 403721
          </p>
          <p className="text-white/40 text-xs mb-8">
            ADVANI HOTELS & RESORTS (INDIA) LTD<br />
            18 JOLLY MAKER CHAMBERS II<br />
            NARIMAN POINT, MUMBAI 400021 INDIA
          </p>
        </div>

        {/* Contact */}
        <div className="mt-8 pt-8 border-t border-white/10">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-medium uppercase tracking-wider text-sm mb-4">Reservations/Hotel Direct</h4>
              <ul className="space-y-2">
                <li className="flex items-center gap-3 text-sm">
                  <Phone className="w-4 h-4 text-[#c9a227]" />
                  <span className="text-white/60">+91 832 669 5000 | Room Reservation</span>
                </li>
                <li className="flex items-center gap-3 text-sm">
                  <Phone className="w-4 h-4 text-[#c9a227]" />
                  <span className="text-white/60">9152001789 | Hotel Number</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium uppercase tracking-wider text-sm mb-4">Mumbai Office</h4>
              <ul className="space-y-2">
                <li className="flex items-center gap-3 text-sm">
                  <Phone className="w-4 h-4 text-[#c9a227]" />
                  <span className="text-white/60">+91 22 2285 0101</span>
                </li>
                <li className="flex items-center gap-3 text-sm">
                  <Mail className="w-4 h-4 text-[#c9a227]" />
                  <a href="#" className="text-white/60 hover:text-[#c9a227] transition-colors">Send us a query</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/40">
            <p>© 2024 CARAVELA BEACH RESORT GOA</p>
            <p>
              Designed by DBAR Inc. | 
              <a href="https://www.simplotel.com" target="_blank" rel="noopener noreferrer" className="hover:text-white/60 transition-colors ml-1">
                Hotel Website and Booking Engine by Simplotel
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}