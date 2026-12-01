import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Flame,
  Clock,
  Sparkles,
} from 'lucide-react';
import FoodImage from '../components/ui/FoodImage';
import ProductCard from '../components/ui/ProductCard';
import {
  CATEGORIES,
  MENU_ITEMS,
  getFeaturedItems,
} from '../data/menuData';
import { useCart } from '../context/CartContext';
import usePageTitle from '../utils/usePageTitle';

const PROMO_SLIDES = [
  {
    id: 'slide-1',
    tag: 'MIDNIGHT ZINGER CRAVER',
    title: 'SPICE UP YOUR BITES',
    subtitle: 'Crispy double-crunch Zinger, loaded fries & chilled drink — hot till 3 AM.',
    ctaText: 'ORDER NOW',
    ctaLink: '/menu?category=deals',
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1600&q=85',
    badge: 'RS 650',
  },
  {
    id: 'slide-2',
    tag: 'CHARCOAL BBQ PLATTER',
    title: 'LIVE COAL SIZZLE',
    subtitle: 'Chicken Tikka, Malai Boti, Seekh Kabab & Roghni Naan straight off the grill.',
    ctaText: 'EXPLORE BBQ',
    ctaLink: '/menu?category=bbq',
    image:
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1600&q=85',
    badge: 'RS 2,450',
  },
  {
    id: 'slide-3',
    tag: 'KARAHI DAWAT FEAST',
    title: 'NAZIMABAD’S #1 KARAHI',
    subtitle: 'Full Kg sizzling Chicken & Mutton Karahi cooked fresh in pure desi spices.',
    ctaText: 'ORDER KARAHI',
    ctaLink: '/menu?category=karahi',
    image:
      'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=1600&q=85',
    badge: 'FRESH WOK',
  },
];

const STORY_CARDS = [
  {
    id: 'story-deals',
    title: 'HOT DEALS',
    sub: 'Save Up To 25%',
    link: '/menu?category=deals',
    image:
      'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'story-night',
    title: 'LATE NIGHT',
    sub: 'Open Till 3 AM',
    link: '/menu?category=fast-food',
    image:
      'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'story-bbq',
    title: 'CHARCOAL BBQ',
    sub: 'Smoky Skewers',
    link: '/menu?category=bbq',
    image:
      'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'story-karahi',
    title: 'KARAHI HEAT',
    sub: 'Half & Full Kg',
    link: '/menu?category=karahi',
    image:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'story-biryani',
    title: 'NALLI BIRYANI',
    sub: 'Karachi Special',
    link: '/menu?category=biryani',
    image:
      'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=700&q=80',
  },
];

const Home = () => {
  usePageTitle(
    'Hot Bites | Spice Up Your Bites — Nazimabad No. 5, Karachi',
    "Order Karachi's favorite Fast Food, Charcoal BBQ, Karahi, Handi & Nalli Biryani online from Hot Bites Nazimabad No. 5. Open till 3:00 AM."
  );

  const [currentSlide, setCurrentSlide] = useState(0);
  const [addedId, setAddedId] = useState(null);
  const catScrollRef = useRef(null);

  const { addToCart } = useCart();
  const featuredItems = getFeaturedItems().slice(0, 6);
  const topDeals = MENU_ITEMS.filter((item) => item.isDeal).slice(0, 4);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % PROMO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleQuickAdd = (e, item) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultVariant =
      item.variants && item.variants.length > 0 ? item.variants[0] : null;
    addToCart(item, 1, defaultVariant, [], item.spiceLevel, '');
    setAddedId(item.id);
    setTimeout(() => setAddedId(null), 1600);
  };

  const scrollCategories = (dir) => {
    if (catScrollRef.current) {
      catScrollRef.current.scrollBy({
        left: dir === 'left' ? -280 : 280,
        behavior: 'smooth',
      });
    }
  };

  const slide = PROMO_SLIDES[currentSlide];

  return (
    <div className="bg-[#080808] text-white pb-20 space-y-12 sm:space-y-16">
      <section className="relative w-full h-[460px] sm:h-[540px] lg:h-[600px] overflow-hidden bg-black">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0.3, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.3 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0"
          >
            <FoodImage
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-black/40" />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
          <div className="max-w-2xl space-y-4">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-md bg-brand-orange text-black font-display text-xs tracking-wider uppercase">
                {slide.tag}
              </span>
              <span className="px-3 py-1 rounded-md bg-brand-yellow text-black font-display text-xs tracking-wider uppercase">
                {slide.badge}
              </span>
            </div>

            <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl text-white leading-[0.9] tracking-tight uppercase">
              {slide.title}
            </h1>

            <p className="text-sm sm:text-base text-zinc-300 max-w-lg font-sans">
              {slide.subtitle}
            </p>

            <div className="pt-2 flex items-center gap-3">
              <Link
                to={slide.ctaLink}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-ember-gradient hover:bg-ember-gradient-hover text-white font-display text-lg tracking-wider uppercase shadow-ember hover:scale-105 transition-transform"
              >
                <span>{slide.ctaText}</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5">
          {PROMO_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                idx === currentSlide
                  ? 'w-8 bg-brand-orange'
                  : 'w-2.5 bg-white/30 hover:bg-white/60'
              }`}
            />
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {STORY_CARDS.map((card) => (
            <Link
              key={card.id}
              to={card.link}
              className="group relative h-52 sm:h-64 rounded-2xl overflow-hidden border border-white/10 hover:border-brand-orange transition-all duration-300"
            >
              <FoodImage
                src={card.image}
                alt={card.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
              <div className="absolute bottom-3.5 left-3.5 right-3.5">
                <span className="text-[10px] font-heading font-bold uppercase tracking-widest text-brand-yellow block">
                  {card.sub}
                </span>
                <h3 className="font-display text-xl sm:text-2xl text-white uppercase tracking-wide group-hover:text-brand-orange transition-colors">
                  {card.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[#161616] border border-white/10 p-5 sm:p-7 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border border-brand-orange/40 shrink-0 bg-black">
              <FoodImage
                src="https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=400&q=80"
                alt="Hot Bites Combo"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-brand-yellow text-xs font-heading font-bold uppercase tracking-wider">
                <Clock className="w-3.5 h-3.5 text-brand-orange" />
                <span>35 MINS EXPRESS DELIVERY • NAZIMABAD NO. 5</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl text-white uppercase tracking-tight">
                HUNGRY IN NAZIMABAD? YOUR HOT BITES ORDER IS 35 MINS AWAY
              </h2>
            </div>
          </div>

          <Link
            to="/menu"
            className="w-full md:w-auto px-7 py-3.5 rounded-xl bg-ember-gradient hover:bg-ember-gradient-hover text-white font-display text-base tracking-wider uppercase text-center shadow-ember shrink-0 transition-transform hover:scale-105"
          >
            EXPLORE FULL MENU
          </Link>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-7 bg-brand-orange rounded-full" />
            <h2 className="font-display text-2xl sm:text-3xl text-white uppercase tracking-wide">
              EXPLORE MENU
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollCategories('left')}
              aria-label="Scroll categories left"
              className="w-9 h-9 rounded-full bg-[#161616] hover:bg-brand-orange text-white border border-white/10 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollCategories('right')}
              aria-label="Scroll categories right"
              className="w-9 h-9 rounded-full bg-[#161616] hover:bg-brand-orange text-white border border-white/10 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <Link
              to="/menu"
              className="ml-2 text-xs font-heading font-bold uppercase tracking-wider text-brand-orange hover:text-brand-yellow"
            >
              View All
            </Link>
          </div>
        </div>

        <div
          ref={catScrollRef}
          className="flex items-stretch gap-4 overflow-x-auto pb-2 scrollbar-none scroll-smooth"
        >
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              to={`/menu?category=${cat.slug}`}
              className="group w-36 sm:w-44 shrink-0 rounded-2xl bg-[#161616] border border-white/10 hover:border-brand-orange p-3 flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden mb-3 border-2 border-white/10 group-hover:border-brand-orange transition-colors">
                <FoodImage
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <span className="font-display text-base sm:text-lg text-white group-hover:text-brand-yellow uppercase tracking-wide">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-7 bg-brand-orange rounded-full" />
            <h2 className="font-display text-2xl sm:text-3xl text-white uppercase tracking-wide flex items-center gap-2">
              <Flame className="w-6 h-6 text-brand-orange fill-brand-orange" />
              <span>BEST SELLERS</span>
            </h2>
          </div>

          <Link
            to="/menu"
            className="text-xs font-heading font-bold uppercase tracking-wider text-brand-orange hover:text-brand-yellow flex items-center gap-1"
          >
            <span>Full Menu</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredItems.map((item) => (
            <ProductCard
              key={item.id}
              item={item}
              onQuickAdd={handleQuickAdd}
              isAdded={addedId === item.id}
            />
          ))}
        </div>
      </section>

      {topDeals.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="w-1.5 h-7 bg-brand-yellow rounded-full" />
              <h2 className="font-display text-2xl sm:text-3xl text-white uppercase tracking-wide flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-brand-yellow" />
                <span>TOP DEALS</span>
              </h2>
            </div>

            <Link
              to="/menu?category=deals"
              className="text-xs font-heading font-bold uppercase tracking-wider text-brand-yellow hover:text-brand-orange flex items-center gap-1"
            >
              <span>All Deals</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {topDeals.map((item) => (
              <ProductCard
                key={item.id}
                item={item}
                onQuickAdd={handleQuickAdd}
                isAdded={addedId === item.id}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;
