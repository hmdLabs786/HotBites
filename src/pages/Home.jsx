import React from 'react';
import { Link } from 'react-router-dom';
import { Flame, ArrowRight, Clock, MapPin, Truck, Star, Phone, MessageSquare, Sparkles, ShieldCheck } from 'lucide-react';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Card from '../components/ui/Card';
import FoodImage from '../components/ui/FoodImage';
import { CATEGORIES, getFeaturedItems, RESTAURANT_INFO } from '../data/menuData';
import { useCart } from '../context/CartContext';
import usePageTitle from '../utils/usePageTitle';

const Home = () => {
  usePageTitle(
    'Spice Up Your Bites | Nazimabad No. 5, Karachi',
    "Karachi's craving capital for sizzling charcoal BBQ, loaded Zinger burgers, authentic Desi Karahi, creamy Handis, and fragrant Nalli Biryani in Nazimabad."
  );

  const featuredItems = getFeaturedItems();
  const { addToCart } = useCart();
  const [addedId, setAddedId] = React.useState(null);

  const handleQuickAdd = (e, item) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultVariant = item.variants && item.variants.length > 0 ? item.variants[0] : null;
    addToCart(item, 1, defaultVariant, [], item.spiceLevel, '');
    setAddedId(item.id);
    setTimeout(() => setAddedId(null), 1800);
  };

  return (
    <div className="space-y-16 sm:space-y-24 pb-20">
      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden pt-8 pb-16 lg:pt-16 lg:pb-24">
        {/* Ambient Fire Glow Background */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-orange/15 rounded-full blur-[140px] pointer-events-none -z-10" />
        <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-brand-yellow/10 rounded-full blur-[120px] pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Hero Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              {/* Top Tagline Pill */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-surface/90 border border-brand-orange/40 text-xs sm:text-sm font-heading font-semibold text-brand-yellow shadow-ember">
                <Flame className="w-4 h-4 text-brand-orange fill-brand-orange animate-bounce" />
                <span>Nazimabad No. 5's Ultimate Spice Destination</span>
              </div>

              {/* Main Headline */}
              <h1 className="font-heading font-black text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white leading-[1.08]">
                SPICE UP <br />
                <span className="text-ember-gradient">YOUR BITES!</span>
              </h1>

              {/* Subtitle / Description */}
              <p className="text-base sm:text-lg text-zinc-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Karachi's craving capital for sizzling charcoal BBQ, loaded Zinger burgers, authentic Desi Karahi, creamy Handis, and fragrant Nalli Biryani. Sizzling hot, freshly prepared, and delivered straight to your doorstep.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                <Button to="/menu" size="lg" icon={ArrowRight} iconPosition="right">
                  Order Now (Explore Menu)
                </Button>

                <Button
                  variant="whatsapp"
                  size="lg"
                  icon={MessageSquare}
                  as="a"
                  href={`https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(RESTAURANT_INFO.whatsappMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp Order
                </Button>
              </div>

              {/* Highlights Strip */}
              <div className="pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
                <div className="space-y-0.5">
                  <div className="text-brand-orange font-heading font-bold text-lg sm:text-xl">12PM - 3AM</div>
                  <div className="text-xs text-zinc-400">Night Owl Delivery</div>
                </div>
                <div className="space-y-0.5">
                  <div className="text-brand-yellow font-heading font-bold text-lg sm:text-xl">Nazimabad #5</div>
                  <div className="text-xs text-zinc-400">Heart of Karachi</div>
                </div>
                <div className="space-y-0.5">
                  <div className="text-white font-heading font-bold text-lg sm:text-xl">30-45 mins</div>
                  <div className="text-xs text-zinc-400">Fast Express Delivery</div>
                </div>
                <div className="space-y-0.5">
                  <div className="text-emerald-400 font-heading font-bold text-lg sm:text-xl">100% Fresh</div>
                  <div className="text-xs text-zinc-400">Halal Prime Cuts</div>
                </div>
              </div>
            </div>

            {/* Hero Right Visual Banner */}
            <div className="lg:col-span-5 relative group">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Multi-layer Glowing Ember Aura Backdrop */}
                <div className="absolute -inset-4 bg-gradient-to-r from-brand-orange/40 via-brand-yellow/30 to-red-600/30 rounded-[36px] blur-2xl opacity-60 group-hover:opacity-85 transition-opacity duration-700 animate-pulse" />
                <div className="absolute -top-6 -right-6 w-32 h-32 bg-brand-yellow/30 rounded-full blur-xl animate-float" />
                <div className="absolute -bottom-6 -left-6 w-36 h-36 bg-brand-orange/30 rounded-full blur-xl animate-float" />

                <div className="relative rounded-3xl overflow-hidden border-2 border-brand-orange/40 bg-[#161616] shadow-ember-lg group-hover:border-brand-orange/70 transition-all duration-500">
                  <FoodImage
                    src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=80"
                    alt="Hot Bites Grilled BBQ Karachi"
                    className="w-full h-80 sm:h-96 object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/40 to-transparent pointer-events-none" />

                  {/* Floating Price & Badge Tag */}
                  <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-brand-surface/90 backdrop-blur-md border border-white/10 flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-1 text-amber-400 text-xs mb-1">
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        <span className="font-bold">5.0 (400+ Karachi Reviews)</span>
                      </div>
                      <h4 className="font-heading font-bold text-white text-base">Grand BBQ Platter</h4>
                      <p className="text-xs text-zinc-400">Tikka, Malai Boti, Seekh Kababs & Parathas</p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-zinc-400">From</span>
                      <div className="font-heading font-extrabold text-brand-orange text-lg">Rs. 2,450</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CATEGORIES SECTION ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-brand-orange text-xs font-heading font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Explore Our Menu</span>
            </div>
            <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-white mt-1">
              Featured Categories
            </h2>
            <p className="text-sm text-zinc-400 mt-1">
              Craving something crispy or sizzling desi? Pick a category to dive in.
            </p>
          </div>

          <Button to="/menu" variant="secondary" size="sm" icon={ArrowRight} iconPosition="right">
            View All Categories
          </Button>
        </div>

        {/* 7 Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              to={`/menu?category=${cat.slug}`}
              className="group relative rounded-2xl overflow-hidden border border-white/10 bg-[#161616] p-4 sm:p-5 hover:border-brand-orange/60 hover:shadow-ember transition-all duration-300 flex flex-col justify-between"
            >
              {/* Category Image Preview */}
              <div className="h-32 sm:h-36 rounded-xl overflow-hidden mb-4 relative">
                <FoodImage
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-black/70 backdrop-blur-sm text-[10px] font-heading font-semibold text-zinc-300">
                  {cat.itemCount} Items
                </span>
              </div>

              <div>
                <h3 className="font-heading font-bold text-base sm:text-lg text-white group-hover:text-brand-yellow transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs text-zinc-400 mt-1 line-clamp-1">
                  {cat.tagline}
                </p>
              </div>

              <div className="mt-3 pt-3 border-t border-white/5 flex items-center justify-between text-xs font-semibold text-brand-orange group-hover:text-brand-yellow transition-colors">
                <span>Browse Category</span>
                <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}

          {/* Quick Contact & Custom Order Card */}
          <div className="rounded-2xl border border-dashed border-brand-orange/40 bg-gradient-to-br from-brand-orange/10 to-transparent p-5 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-brand-orange/20 flex items-center justify-center text-brand-orange mb-3">
                <Phone className="w-5 h-5" />
              </div>
              <h3 className="font-heading font-bold text-white text-base">Custom Party Order?</h3>
              <p className="text-xs text-zinc-400 mt-1">
                Hosting a Dawat or party in Nazimabad? Call us directly for bulk discounts.
              </p>
            </div>
            <a
              href={`tel:${RESTAURANT_INFO.phone}`}
              className="mt-4 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-brand-surface text-brand-white text-xs font-bold border border-white/10 hover:border-brand-orange transition-colors"
            >
              <span>{RESTAURANT_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* ================= FEATURED HOT PICKS ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-brand-yellow text-xs font-heading font-bold uppercase tracking-wider">
              <Flame className="w-3.5 h-3.5 fill-brand-yellow" />
              <span>Customer Favorites</span>
            </div>
            <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-white mt-1">
              Today's Hot Picks
            </h2>
            <p className="text-sm text-zinc-400 mt-1">
              Hand-picked bestsellers ordered daily by thousands of Karachiites.
            </p>
          </div>

          <Button to="/menu" variant="outline" size="sm">
            Explore All 27+ Items
          </Button>
        </div>

        {/* Featured Items Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredItems.map((item) => (
            <Card key={item.id} className="flex flex-col h-full group">
              {/* Product Image */}
              <div className="relative h-48 overflow-hidden bg-brand-surface">
                <FoodImage
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#161616] via-transparent to-black/30 pointer-events-none" />

                {/* Badges Overlay */}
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
                    <Badge variant="popular" size="sm">
                      Best Seller
                    </Badge>
                  </div>
                )}
              </div>

              {/* Product Details */}
              <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <Link
                      to={`/product/${item.id}`}
                      className="font-heading font-bold text-lg text-white hover:text-brand-orange transition-colors line-clamp-1"
                    >
                      {item.name}
                    </Link>
                  </div>

                  <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Price and CTA */}
                <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                  <div>
                    <span className="text-[11px] text-zinc-500 block">Price</span>
                    <div className="font-heading font-black text-xl text-brand-orange">
                      Rs. {item.price.toLocaleString()}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      to={`/product/${item.id}`}
                      variant="ghost"
                      size="sm"
                      className="text-xs"
                    >
                      Details
                    </Button>

                    <Button
                      variant={addedId === item.id ? 'secondary' : 'primary'}
                      size="sm"
                      onClick={(e) => handleQuickAdd(e, item)}
                    >
                      {addedId === item.id ? 'Added! ✓' : '+ Add'}
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* ================= WHY KARACHI LOVES HOT BITES ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-[#1a1a1a] via-[#121212] to-[#0d0d0d] border border-white/10 p-8 sm:p-12 relative overflow-hidden">
          <div className="max-w-3xl space-y-4 relative z-10">
            <span className="text-brand-orange text-xs font-heading font-bold uppercase tracking-wider">
              The Hot Bites Promise
            </span>
            <h2 className="font-heading font-black text-2xl sm:text-4xl text-white">
              Why Foodies in Nazimabad & Karachi Choose Us
            </h2>
            <p className="text-sm text-zinc-300 leading-relaxed">
              We never compromise on fire, flavor, or hygiene. From charcoal skewers roasted over live coals to handis slow-simmered with desi makhan, we deliver genuine Karachi street passion to your home.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-brand-orange/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Flame className="w-4 h-4 text-brand-orange" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-white text-sm">Real Coal Ember Grilling</h4>
                  <p className="text-xs text-zinc-400">Authentic smoky aroma that gas grills simply can't copy.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-brand-yellow/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Clock className="w-4 h-4 text-brand-yellow" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-white text-sm">Late Night Craving Rescue</h4>
                  <p className="text-xs text-zinc-400">Kitchen stays sizzling hot until 3:00 AM every single night.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center shrink-0 mt-0.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-white text-sm">100% Fresh Halal Cuts</h4>
                  <p className="text-xs text-zinc-400">Daily butchered fresh chicken and prime beef undercut.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Truck className="w-4 h-4 text-purple-400" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-white text-sm">Thermal-Insulated Delivery</h4>
                  <p className="text-xs text-zinc-400">Your burgers stay crispy and your Karahi stays boiling hot.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= LATE NIGHT CTA BANNER ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-ember-gradient p-8 sm:p-12 shadow-ember flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div className="space-y-2 text-white max-w-xl">
            <span className="text-xs font-heading font-bold uppercase tracking-wider bg-black/20 px-3 py-1 rounded-full inline-block">
              Open Daily 12:00 PM – 3:00 AM
            </span>
            <h2 className="font-heading font-black text-3xl sm:text-4xl">
              Ready to Spice Up Your Bites?
            </h2>
            <p className="text-sm text-white/90">
              Browse our menu, select your preferred spice level, and get your food piping hot in Nazimabad.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button
              to="/menu"
              variant="secondary"
              size="lg"
              className="bg-brand-dark hover:bg-black text-white border-0 shadow-xl"
            >
              Order Online Now
            </Button>
            <Button
              variant="whatsapp"
              size="lg"
              as="a"
              href={`https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(RESTAURANT_INFO.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-emerald-800 hover:bg-zinc-100 shadow-xl"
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
