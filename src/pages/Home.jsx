import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from 'framer-motion';
import {
  Flame,
  ArrowRight,
  Clock,
  MapPin,
  Truck,
  Star,
  Phone,
  MessageSquare,
  Sparkles,
  ShieldCheck,
  Check,
  Plus,
  UtensilsCrossed,
} from 'lucide-react';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Card from '../components/ui/Card';
import FoodImage from '../components/ui/FoodImage';
import { CATEGORIES, getFeaturedItems, RESTAURANT_INFO } from '../data/menuData';
import { useCart } from '../context/CartContext';
import usePageTitle from '../utils/usePageTitle';

const Home = () => {
  usePageTitle(
    'Hot Bites | Spice Up Your Bites — Nazimabad No. 5, Karachi',
    "Karachi's craving capital for sizzling charcoal BBQ, loaded Zinger burgers, authentic Desi Karahi, creamy Handis, and fragrant Nalli Biryani in Nazimabad."
  );

  const featuredItems = getFeaturedItems();
  const { addToCart } = useCart();
  const [addedId, setAddedId] = React.useState(null);

  const heroRef = useRef(null);
  const { scrollY } = useScroll();

  const watermarkX1 = useTransform(scrollY, [0, 800], [0, -180]);
  const watermarkX2 = useTransform(scrollY, [0, 800], [0, 140]);
  const foodParallaxY = useTransform(scrollY, [0, 600], [0, 65]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-180, 180], [12, -12]), {
    stiffness: 180,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mouseX, [-180, 180], [-12, 12]), {
    stiffness: 180,
    damping: 24,
  });

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set(event.clientX - centerX);
    mouseY.set(event.clientY - centerY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleQuickAdd = (e, item) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultVariant =
      item.variants && item.variants.length > 0 ? item.variants[0] : null;
    addToCart(item, 1, defaultVariant, [], item.spiceLevel, '');
    setAddedId(item.id);
    setTimeout(() => setAddedId(null), 1800);
  };

  const marqueeItems = [
    '🔥 CHARCOAL BBQ',
    '🍔 ZINGER CRUNCH',
    '🍲 KARAHI HEAT',
    '🍗 CHICKEN MALAI BOTI',
    '🍖 NALLI BIRYANI',
    '🌙 LATE NIGHT DELIVERY TILL 3 AM',
    '📍 NAZIMABAD NO. 5',
    '⚡ 30-45 MIN EXPRESS',
    '🔥 SPICE UP YOUR BITES',
  ];

  return (
    <div className="overflow-x-hidden bg-[#080808] text-white">
      {/* ================= 1. FULL-BLEED KINETIC STUDIO HERO ================= */}
      <section
        ref={heroRef}
        className="relative min-h-[92vh] flex items-center justify-center overflow-hidden pt-6 pb-20 lg:py-16"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_68%_45%,rgba(255,85,0,0.22)_0%,rgba(255,184,0,0.06)_38%,rgba(8,8,8,0)_72%)] pointer-events-none" />
        <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] bg-brand-orange/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-10 right-0 w-[450px] h-[450px] bg-brand-yellow/10 rounded-full blur-[130px] pointer-events-none" />

        <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
          <motion.div
            style={{ x: watermarkX1 }}
            className="absolute top-6 left-0 whitespace-nowrap font-display text-[7rem] sm:text-[13rem] lg:text-[17rem] leading-none text-white/[0.03] tracking-tighter"
          >
            HOT BITES • KARACHI • SPICE • HOT BITES
          </motion.div>
          <motion.div
            style={{ x: watermarkX2 }}
            className="absolute bottom-4 left-0 whitespace-nowrap font-display text-[6rem] sm:text-[11rem] lg:text-[15rem] leading-none text-brand-orange/[0.035] tracking-tighter"
          >
            NAZIMABAD NO. 5 • SIZZLING FLAME • OPEN TILL 3AM
          </motion.div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Column: Bold Gen-Z Typography & CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-6 text-center lg:text-left pt-4 lg:pt-0"
            >
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#161616] border border-brand-orange/40 text-xs sm:text-sm font-heading font-bold text-brand-yellow shadow-ember">
                <span className="w-2 h-2 rounded-full bg-brand-orange animate-ping" />
                <Flame className="w-4 h-4 text-brand-orange fill-brand-orange" />
                <span className="tracking-wide uppercase">
                  Nazimabad No. 5 • Open Daily Till 3:00 AM
                </span>
              </div>

              <h1 className="font-display text-5xl sm:text-7xl lg:text-[6.8rem] tracking-tight text-white leading-[0.9] uppercase">
                SPICE UP <br />
                <span className="text-ember-gradient drop-shadow-[0_0_35px_rgba(255,85,0,0.55)]">
                  YOUR BITES.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-zinc-300 max-w-xl mx-auto lg:mx-0 leading-relaxed font-sans font-normal">
                Karachi's craving capital for sizzling charcoal BBQ, loaded
                gourmet Zinger burgers, authentic handi karahi, and fragrant
                Nalli Biryani. Prepared sizzling hot and delivered straight to
                your door.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                <Button
                  to="/menu"
                  size="lg"
                  icon={ArrowRight}
                  iconPosition="right"
                  className="font-display text-lg tracking-wide px-8 py-4 shadow-ember hover:shadow-ember-lg"
                >
                  ORDER NOW
                </Button>

                <Button
                  to="/menu"
                  variant="outline"
                  size="lg"
                  className="font-heading font-bold border-white/20 hover:border-brand-orange text-white hover:bg-white/5"
                >
                  EXPLORE MENU
                </Button>

                <Button
                  variant="whatsapp"
                  size="lg"
                  icon={MessageSquare}
                  as="a"
                  href={`https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(RESTAURANT_INFO.whatsappMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-heading font-bold shadow-[0_0_25px_rgba(37,211,102,0.35)]"
                >
                  WhatsApp
                </Button>
              </div>

              {/* Live QSR Stats Strip */}
              <div className="pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
                <div className="p-3 rounded-xl bg-[#121212] border border-white/5">
                  <div className="text-brand-orange font-display text-2xl tracking-tight">
                    12PM - 3AM
                  </div>
                  <div className="text-[11px] font-medium text-zinc-400 uppercase tracking-wider">
                    Late Night Delivery
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[#121212] border border-white/5">
                  <div className="text-brand-yellow font-display text-2xl tracking-tight">
                    NAZIMABAD #5
                  </div>
                  <div className="text-[11px] font-medium text-zinc-400 uppercase tracking-wider">
                    Flagship Branch
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[#121212] border border-white/5">
                  <div className="text-white font-display text-2xl tracking-tight">
                    30-45 MIN
                  </div>
                  <div className="text-[11px] font-medium text-zinc-400 uppercase tracking-wider">
                    Express Karachi
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[#121212] border border-white/5">
                  <div className="text-emerald-400 font-display text-2xl tracking-tight">
                    100% FRESH
                  </div>
                  <div className="text-[11px] font-medium text-zinc-400 uppercase tracking-wider">
                    Halal Prime Cuts
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Interactive 3D Parallax Food Showcase */}
            <motion.div
              style={{ y: foodParallaxY }}
              className="lg:col-span-5 flex justify-center perspective-[1000px]"
            >
              <motion.div
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{
                  rotateX,
                  rotateY,
                  transformStyle: 'preserve-3d',
                }}
                className="relative w-full max-w-lg cursor-pointer group"
              >
                {/* Glowing Studio Ambient Rings */}
                <div className="absolute -inset-6 bg-gradient-to-tr from-brand-orange/45 via-brand-yellow/35 to-red-600/30 rounded-[44px] blur-3xl opacity-70 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                <div className="absolute -top-6 -right-6 w-36 h-36 bg-brand-yellow/30 rounded-full blur-2xl animate-float pointer-events-none" />
                <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-brand-orange/35 rounded-full blur-2xl animate-float pointer-events-none" />

                {/* Main Food Card Container */}
                <div className="relative rounded-[32px] overflow-hidden border-2 border-brand-orange/50 bg-[#121212] shadow-qsr-pop group-hover:border-brand-orange transition-all duration-500">
                  <div className="relative h-80 sm:h-[420px] overflow-hidden">
                    <FoodImage
                      src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=85"
                      alt="Hot Bites Sizzling Charcoal BBQ Platter Karachi"
                      className="w-full h-full object-cover object-center transform group-hover:scale-110 group-hover:-rotate-1 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-black/25 to-transparent pointer-events-none" />

                    {/* Top Floating Badge */}
                    <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/85 backdrop-blur-md border border-brand-orange/40 text-xs font-heading font-black text-white shadow-lg">
                      <Flame className="w-4 h-4 text-brand-orange fill-brand-orange animate-bounce" />
                      <span>KARACHI'S #1 HEAT</span>
                    </div>

                    <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-red-600 text-white font-display text-xs tracking-wider uppercase shadow-ember">
                      SIZZLING FRESH
                    </div>

                    {/* Bottom Floating Info Pill */}
                    <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-[#161616]/95 backdrop-blur-xl border border-white/10 flex items-center justify-between shadow-2xl">
                      <div>
                        <div className="flex items-center gap-1.5 text-amber-400 text-xs font-bold mb-1">
                          <Star className="w-3.5 h-3.5 fill-amber-400" />
                          <span>5.0 (400+ Karachi Reviews)</span>
                        </div>
                        <h4 className="font-display text-lg text-white tracking-wide uppercase">
                          Grand BBQ Platter
                        </h4>
                        <p className="text-xs text-zinc-400">
                          Tikka, Malai Boti, Seekh Kababs & Roghni Naan
                        </p>
                      </div>

                      <div className="text-right pl-3 border-l border-white/10">
                        <span className="text-[10px] text-zinc-400 uppercase tracking-wider block">
                          From
                        </span>
                        <div className="font-display text-2xl text-brand-orange">
                          Rs. 2,450
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= 2. INFINITE KINETIC TICKER / MARQUEE ================= */}
      <section className="relative -mt-6 sm:-mt-8 z-20 overflow-hidden py-4 bg-gradient-to-r from-brand-orange via-amber-500 to-brand-orange transform -rotate-1 shadow-ember">
        <div className="flex whitespace-nowrap overflow-hidden select-none">
          <div className="flex items-center gap-8 animate-marquee text-black font-display text-xl sm:text-2xl font-black tracking-wide uppercase">
            {marqueeItems.concat(marqueeItems).map((text, idx) => (
              <span key={idx} className="flex items-center gap-6">
                <span>{text}</span>
                <span className="text-black/40">•</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 3. KFC-STYLE VISUAL CATEGORY TILES ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2 text-brand-orange text-xs font-heading font-black uppercase tracking-widest">
              <Sparkles className="w-4 h-4 text-brand-yellow" />
              <span>THE FLAVOR VAULT</span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl text-white mt-1 tracking-tight">
              CRAVE-WORTHY CATEGORIES
            </h2>
            <p className="text-sm text-zinc-400 mt-1 max-w-xl">
              From crispy golden Zingers to handi pots slow-cooked over glowing
              coals, select your vibe below.
            </p>
          </div>

          <Button
            to="/menu"
            variant="outline"
            size="md"
            icon={ArrowRight}
            iconPosition="right"
            className="font-heading font-bold self-start sm:self-auto"
          >
            VIEW ALL ITEMS
          </Button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
            >
              <Link
                to={`/menu?category=${cat.slug}`}
                className="group relative rounded-2xl overflow-hidden border border-white/10 bg-[#121212] p-4 sm:p-5 hover:border-brand-orange hover:shadow-ember-lg transition-all duration-300 flex flex-col justify-between h-full"
              >
                <div className="h-36 sm:h-44 rounded-xl overflow-hidden mb-4 relative bg-[#181818]">
                  <FoodImage
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />
                  <span className="absolute bottom-2 right-2 px-2.5 py-0.5 rounded-full bg-black/80 backdrop-blur-sm text-[11px] font-heading font-bold text-brand-yellow border border-white/10">
                    {cat.itemCount} Items
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-xl sm:text-2xl text-white group-hover:text-brand-yellow transition-colors tracking-wide">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1 line-clamp-1">
                    {cat.tagline}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs font-bold text-brand-orange group-hover:text-brand-yellow transition-colors">
                  <span className="uppercase tracking-wider">Explore</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
                </div>
              </Link>
            </motion.div>
          ))}

          {/* Custom Party Order Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.3 }}
            className="rounded-2xl border-2 border-dashed border-brand-orange/40 bg-gradient-to-br from-brand-orange/15 to-transparent p-5 flex flex-col justify-between"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-brand-orange/20 border border-brand-orange/40 flex items-center justify-center text-brand-orange mb-3 shadow-ember">
                <Phone className="w-5 h-5" />
              </div>
              <h3 className="font-display text-xl sm:text-2xl text-white tracking-wide">
                CUSTOM DAWAT ORDER?
              </h3>
              <p className="text-xs text-zinc-300 mt-1">
                Hosting a Dawat or late-night gaming party in Nazimabad? Call us
                directly for hot bulk platters.
              </p>
            </div>
            <a
              href={`tel:${RESTAURANT_INFO.phone}`}
              className="mt-4 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-brand-surface text-brand-yellow text-xs font-bold border border-brand-orange/40 hover:bg-brand-orange hover:text-white transition-all shadow-md"
            >
              <span>{RESTAURANT_INFO.phoneDisplay}</span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* ================= 4. FEATURED HOT PICKS (QSR KIOSK STYLE) ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2 text-brand-yellow text-xs font-heading font-black uppercase tracking-widest">
              <Flame className="w-4 h-4 fill-brand-yellow text-brand-yellow" />
              <span>CROWD FAVORITES</span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl text-white mt-1 tracking-tight">
              TODAY'S HOTTEST PICKS
            </h2>
            <p className="text-sm text-zinc-400 mt-1 max-w-xl">
              Ordered by hundreds of Karachi food lovers every day. Sizzling,
              crispy, and uncompromised heat.
            </p>
          </div>

          <Button
            to="/menu"
            variant="outline"
            size="md"
            className="font-heading font-bold"
          >
            EXPLORE FULL MENU ({featuredItems.length * 3}+)
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <Card className="flex flex-col h-full group bg-[#121212] border-white/10 hover:border-brand-orange/70 hover:shadow-qsr-pop transition-all duration-300">
                <div className="relative h-52 overflow-hidden bg-brand-surface">
                  <FoodImage
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-108 group-hover:-rotate-1 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-black/40 pointer-events-none" />

                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    <Badge variant="category" size="sm">
                      {item.category}
                    </Badge>
                    {item.spiceLevel !== 'None' && (
                      <Badge spiceLevel={item.spiceLevel} size="sm" />
                    )}
                  </div>

                  {item.isPopular && (
                    <div className="absolute top-3 right-3">
                      <span className="px-2.5 py-0.5 rounded-full bg-brand-orange text-white font-display text-xs tracking-wider uppercase shadow-ember">
                        BESTSELLER
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
                  <div>
                    <Link
                      to={`/product/${item.id}`}
                      className="font-display text-2xl text-white hover:text-brand-orange transition-colors line-clamp-1 tracking-wide"
                    >
                      {item.name}
                    </Link>

                    <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed mt-1 font-sans">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-zinc-500 uppercase tracking-widest block font-bold">
                        Price
                      </span>
                      <div className="font-display text-2xl text-brand-orange">
                        Rs. {item.price.toLocaleString()}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Button
                        to={`/product/${item.id}`}
                        variant="ghost"
                        size="sm"
                        className="text-xs font-bold uppercase tracking-wider text-zinc-300 hover:text-white"
                      >
                        Customize
                      </Button>

                      <Button
                        variant={addedId === item.id ? 'secondary' : 'primary'}
                        size="sm"
                        onClick={(e) => handleQuickAdd(e, item)}
                        icon={addedId === item.id ? Check : Plus}
                        className="font-heading font-black text-xs uppercase tracking-wider"
                      >
                        {addedId === item.id ? 'Added! ✓' : '+ Add'}
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= 5. THE HOT BITES PROMISE ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl bg-gradient-to-br from-[#161616] via-[#101010] to-[#080808] border border-white/10 p-8 sm:p-12 relative overflow-hidden shadow-2xl"
        >
          <div className="absolute top-0 right-0 w-80 h-80 bg-brand-orange/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-3xl space-y-4 relative z-10">
            <span className="text-brand-orange text-xs font-heading font-black uppercase tracking-widest">
              THE HOT BITES STANDARD
            </span>
            <h2 className="font-display text-3xl sm:text-5xl text-white tracking-tight uppercase">
              WHY KARACHIITES KEEP COMING BACK
            </h2>
            <p className="text-sm text-zinc-300 leading-relaxed font-sans">
              We never compromise on fire, flavor, or hygiene. From charcoal
              skewers roasted over live coals to handis slow-simmered with desi
              makhan, we deliver genuine Karachi street passion to your home.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="w-9 h-9 rounded-xl bg-brand-orange/20 border border-brand-orange/30 flex items-center justify-center shrink-0 mt-0.5">
                  <Flame className="w-5 h-5 text-brand-orange" />
                </div>
                <div>
                  <h4 className="font-display text-base text-white tracking-wide">
                    Real Coal Ember Grilling
                  </h4>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Authentic smoky aroma that gas grills simply can't copy.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="w-9 h-9 rounded-xl bg-brand-yellow/20 border border-brand-yellow/30 flex items-center justify-center shrink-0 mt-0.5">
                  <Clock className="w-5 h-5 text-brand-yellow" />
                </div>
                <div>
                  <h4 className="font-display text-base text-white tracking-wide">
                    Late Night Craving Rescue
                  </h4>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Kitchen stays sizzling hot until 3:00 AM every single night.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center shrink-0 mt-0.5">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <h4 className="font-display text-base text-white tracking-wide">
                    100% Fresh Halal Cuts
                  </h4>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Daily butchered fresh chicken and prime beef undercut.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="w-9 h-9 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center shrink-0 mt-0.5">
                  <Truck className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <h4 className="font-display text-base text-white tracking-wide">
                    Thermal-Insulated Delivery
                  </h4>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Burgers stay crispy and Karahi stays boiling hot.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ================= 6. BOTTOM CTA BANNER (SHARP CONTRAST BUTTONS) ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="rounded-3xl bg-ember-gradient p-8 sm:p-14 shadow-ember-lg flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left relative overflow-hidden">
          <div className="space-y-2 text-white max-w-xl relative z-10">
            <span className="text-xs font-heading font-black uppercase tracking-widest bg-black/30 px-3.5 py-1.5 rounded-full inline-block border border-black/20">
              Open Daily 12:00 PM – 3:00 AM
            </span>
            <h2 className="font-display text-4xl sm:text-5xl text-white tracking-tight uppercase">
              READY TO SPICE UP YOUR BITES?
            </h2>
            <p className="text-sm text-white/95 font-sans leading-relaxed">
              Browse our menu, select your preferred spice level, and get your
              food piping hot in Nazimabad and across Karachi.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 relative z-10">
            <Button
              to="/menu"
              size="lg"
              className="bg-black hover:bg-zinc-900 text-white font-display text-lg tracking-wide px-8 py-4 border border-white/20 shadow-2xl hover:scale-105 transition-transform"
            >
              ORDER ONLINE NOW
            </Button>
            <Button
              size="lg"
              icon={MessageSquare}
              as="a"
              href={`https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(RESTAURANT_INFO.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] hover:bg-[#20ba5a] text-white font-heading font-black text-base px-7 py-4 shadow-[0_0_25px_rgba(37,211,102,0.45)] hover:scale-105 transition-transform border border-emerald-400/40"
            >
              WhatsApp Order
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
