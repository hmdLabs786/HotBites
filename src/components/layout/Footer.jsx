import React from 'react';
import { Link } from 'react-router-dom';
import { Flame, Phone, MapPin, Clock, MessageSquare, Heart, ShieldCheck, Truck } from 'lucide-react';
import { RESTAURANT_INFO, CATEGORIES } from '../../data/menuData';

const Footer = () => {
  return (
    <footer className="bg-[#0f0f0f] border-t border-brand-border/80 text-brand-gray text-sm mt-auto">
      {/* Top Features Strip */}
      <div className="border-b border-white/5 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-brand-surface/40 border border-white/5">
            <div className="w-12 h-12 rounded-xl bg-brand-orange/15 border border-brand-orange/30 flex items-center justify-center shrink-0">
              <Flame className="w-6 h-6 text-brand-orange" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-white text-base">Authentic Spices</h4>
              <p className="text-xs text-brand-gray mt-0.5">Signature Karachi coal BBQ & fresh Karahi masalas</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-2xl bg-brand-surface/40 border border-white/5">
            <div className="w-12 h-12 rounded-xl bg-brand-yellow/15 border border-brand-yellow/30 flex items-center justify-center shrink-0">
              <Truck className="w-6 h-6 text-brand-yellow" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-white text-base">Hot & Fast Delivery</h4>
              <p className="text-xs text-brand-gray mt-0.5">Prompt delivery across Nazimabad & nearby sectors</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-2xl bg-brand-surface/40 border border-white/5">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-white text-base">100% Halal & Fresh</h4>
              <p className="text-xs text-brand-gray mt-0.5">Fresh chicken, premium beef & pure cooking ingredients</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-ember-gradient flex items-center justify-center shadow-ember">
                <Flame className="w-6 h-6 text-white fill-white" />
              </div>
              <span className="font-heading font-black text-2xl tracking-tight text-white">
                HOT <span className="text-ember-gradient">BITES</span>
              </span>
            </div>
            <p className="text-xs leading-relaxed text-zinc-400">
              Spice Up Your Bites! Karachi's ultimate spot for sizzling BBQ, Desi woks, creamy Handis, juicy Zinger burgers, and authentic Nalli Biryani.
            </p>
            <div className="pt-2">
              <a
                href={`https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(RESTAURANT_INFO.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-md transition-all duration-200"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Helpline</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h3 className="font-heading font-bold text-white text-sm uppercase tracking-wider">
              Navigation
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/" className="text-zinc-400 hover:text-brand-orange transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/menu" className="text-zinc-400 hover:text-brand-orange transition-colors">
                  Full Menu
                </Link>
              </li>
              <li>
                <Link to="/cart" className="text-zinc-400 hover:text-brand-orange transition-colors">
                  My Cart
                </Link>
              </li>
              <li>
                <Link to="/checkout" className="text-zinc-400 hover:text-brand-orange transition-colors">
                  Checkout
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-zinc-400 hover:text-brand-orange transition-colors">
                  Contact & Location
                </Link>
              </li>
            </ul>
          </div>

          {/* Top Categories */}
          <div className="space-y-3">
            <h3 className="font-heading font-bold text-white text-sm uppercase tracking-wider">
              Popular Categories
            </h3>
            <ul className="space-y-2 text-xs">
              {CATEGORIES.slice(0, 5).map((category) => (
                <li key={category.id}>
                  <Link
                    to={`/menu?category=${category.slug}`}
                    className="text-zinc-400 hover:text-brand-yellow transition-colors flex items-center justify-between"
                  >
                    <span>{category.name}</span>
                    <span className="text-zinc-600 text-[11px]">{category.itemCount} items</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Branch & Contact Info */}
          <div className="space-y-3">
            <h3 className="font-heading font-bold text-white text-sm uppercase tracking-wider">
              Branch & Timings
            </h3>
            <div className="space-y-3 text-xs text-zinc-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                <span>{RESTAURANT_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brand-yellow shrink-0" />
                <a href={`tel:${RESTAURANT_INFO.phone}`} className="hover:text-white transition-colors">
                  {RESTAURANT_INFO.phoneDisplay}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                <span>Daily: {RESTAURANT_INFO.hours} (Night Owl Friendly)</span>
              </div>
              <div className="pt-2 text-[11px] text-zinc-500 border-t border-white/5">
                Coverage: Nazimabad, Liaquatabad, North Nazimabad & nearby.
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} Hot Bites Karachi. All rights reserved.</p>
          <div className="flex items-center gap-1 text-zinc-400">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-brand-orange fill-brand-orange" />
            <span>for Karachi food lovers</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
