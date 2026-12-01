import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, MessageSquare, Phone } from 'lucide-react';
import { RESTAURANT_INFO } from '../../data/menuData';
import BrandLogo from '../ui/BrandLogo';

const Footer = () => {
  return (
    <footer className="bg-[#0A0A0A] border-t border-white/10 text-zinc-400 text-xs mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <Link to="/" className="inline-block">
            <BrandLogo size="md" />
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(
                RESTAURANT_INFO.whatsappMessage
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#25D366]/15 hover:bg-[#25D366]/25 text-[#25D366] font-heading font-bold border border-[#25D366]/30 transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Order: {RESTAURANT_INFO.phoneDisplay}</span>
            </a>

            <a
              href={`tel:${RESTAURANT_INFO.phone}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#161616] hover:bg-[#222] text-white font-heading font-bold border border-white/10 transition-colors"
            >
              <Phone className="w-4 h-4 text-brand-orange" />
              <span>Call Helpline</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 py-6 border-y border-white/10 font-heading font-semibold uppercase tracking-wider text-[11px]">
          <Link to="/menu" className="text-zinc-300 hover:text-brand-orange transition-colors">
            Full Menu
          </Link>
          <Link
            to="/menu?category=deals"
            className="text-brand-yellow hover:text-brand-orange transition-colors"
          >
            Hot Deals
          </Link>
          <Link to="/contact" className="text-zinc-300 hover:text-brand-orange transition-colors">
            Contact Us
          </Link>
          <div className="flex items-center gap-1.5 text-zinc-400">
            <MapPin className="w-3.5 h-3.5 text-brand-orange shrink-0" />
            <span>Nazimabad No. 5, Karachi</span>
          </div>
          <div className="flex items-center gap-1.5 text-zinc-400 col-span-2 sm:col-span-1 lg:col-span-2">
            <Clock className="w-3.5 h-3.5 text-brand-yellow shrink-0" />
            <span>Open Daily: 12:00 PM – 3:00 AM</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-zinc-500">
          <p>© {new Date().getFullYear()} Hot Bites Karachi. All rights reserved.</p>
          <p className="text-zinc-400 font-heading font-semibold uppercase tracking-widest">
            Spice Up Your Bites
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
