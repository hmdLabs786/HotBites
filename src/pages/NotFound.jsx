import React from 'react';
import { Link } from 'react-router-dom';
import { Flame, ArrowRight, Home as HomeIcon, UtensilsCrossed, Search } from 'lucide-react';
import Button from '../components/ui/Button';
import usePageTitle from '../utils/usePageTitle';

const NotFound = () => {
  usePageTitle('404 — Dish Burned Off The Grill');

  return (
    <div className="max-w-3xl mx-auto px-4 py-20 sm:py-28 text-center space-y-8 animate-fadeIn">
      {/* Visual Charred / Fiery Icon */}
      <div className="relative mx-auto w-28 h-28">
        <div className="absolute inset-0 bg-brand-orange/20 rounded-full blur-2xl animate-pulse" />
        <div className="relative w-28 h-28 rounded-3xl bg-gradient-to-br from-brand-surface to-[#111111] border-2 border-brand-orange/50 flex flex-col items-center justify-center shadow-ember-lg">
          <Flame className="w-14 h-14 text-brand-orange fill-brand-orange animate-bounce" />
        </div>
      </div>

      {/* Headline & Message */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-950/50 border border-red-500/40 text-red-400 text-xs font-heading font-semibold uppercase tracking-wider">
          <span>Error 404 • Missing Order</span>
        </div>

        <h1 className="font-heading font-black text-3xl sm:text-5xl text-white tracking-tight leading-tight">
          Looks Like That Dish Got <br />
          <span className="text-ember-gradient">Burned Off The Grill! 🔥</span>
        </h1>

        <p className="text-sm sm:text-base text-zinc-400 max-w-lg mx-auto leading-relaxed">
          The page or special you're looking for doesn't exist on our Nazimabad counter. Don't worry, there's plenty of fresh, sizzling bites waiting for you!
        </p>
      </div>

      {/* Suggested Quick Links Grid */}
      <div className="p-6 rounded-3xl bg-brand-surface/60 border border-white/10 max-w-lg mx-auto space-y-3">
        <div className="text-xs font-heading font-bold text-zinc-300 uppercase tracking-wider">
          Popular Craving Destinations:
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
          <Link
            to="/menu?category=fast-food"
            className="p-2.5 rounded-xl bg-brand-dark/80 hover:bg-brand-orange/20 border border-white/5 hover:border-brand-orange/50 text-zinc-300 hover:text-white transition-all text-center font-medium"
          >
            🍔 Fast Food
          </Link>
          <Link
            to="/menu?category=bbq"
            className="p-2.5 rounded-xl bg-brand-dark/80 hover:bg-brand-orange/20 border border-white/5 hover:border-brand-orange/50 text-zinc-300 hover:text-white transition-all text-center font-medium"
          >
            🍢 Charcoal BBQ
          </Link>
          <Link
            to="/menu?category=karahi"
            className="p-2.5 rounded-xl bg-brand-dark/80 hover:bg-brand-orange/20 border border-white/5 hover:border-brand-orange/50 text-zinc-300 hover:text-white transition-all text-center font-medium"
          >
            🍲 Desi Karahi
          </Link>
          <Link
            to="/menu?category=biryani"
            className="p-2.5 rounded-xl bg-brand-dark/80 hover:bg-brand-orange/20 border border-white/5 hover:border-brand-orange/50 text-zinc-300 hover:text-white transition-all text-center font-medium"
          >
            🍚 Nalli Biryani
          </Link>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
        <Button to="/menu" variant="primary" size="lg" icon={UtensilsCrossed}>
          Explore Full Menu
        </Button>
        <Button to="/" variant="secondary" size="lg" icon={HomeIcon}>
          Back to Home Page
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
