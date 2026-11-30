import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ShoppingBag,
  ArrowLeft,
  ShieldCheck,
  MapPin,
  Tag,
  CheckCircle,
  AlertCircle,
  Flame,
  Truck,
  Sparkles,
  X
} from 'lucide-react';
import { useCart, FREE_DELIVERY_THRESHOLD } from '../context/CartContext';
import { RESTAURANT_INFO } from '../data/menuData';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import FoodImage from '../components/ui/FoodImage';
import usePageTitle from '../utils/usePageTitle';

const Cart = () => {
  const {
    cartItems,
    updateQuantity,
    removeFromCart,
    clearCart,
    getCartTotal,
    promoCode,
    applyPromoCode,
    removePromoCode,
    calculateDiscount,
    calculateDeliveryFee,
    calculateGrandTotal
  } = useCart();

  usePageTitle(
    cartItems.length > 0 ? `Your Basket (${cartItems.length}) | Hot Bites Karachi` : 'Your Cart is Empty',
    'Review your selected dishes, apply discount vouchers, and calculate Karachi delivery.'
  );

  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const subtotal = getCartTotal();
  const discount = calculateDiscount(subtotal);
  const deliveryFee = calculateDeliveryFee(subtotal, 'delivery');
  const grandTotal = calculateGrandTotal(subtotal, 'delivery');

  // Delivery progress towards Rs. 2,000
  const progressPercent = Math.min(100, Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100));
  const amountNeededForFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const isFreeDeliveryUnlocked = subtotal >= FREE_DELIVERY_THRESHOLD || promoCode?.code === 'NAZIMABAD';

  const handleApplyPromo = (codeToApply = promoInput) => {
    const result = applyPromoCode(codeToApply);
    setPromoFeedback(result);
    if (result.success) {
      setPromoInput('');
    }
  };

  const handleRemovePromo = () => {
    removePromoCode();
    setPromoFeedback({ success: true, message: 'Promo code removed.' });
    setTimeout(() => setPromoFeedback(null), 3000);
  };

  if (cartItems.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center space-y-6">
        <div className="w-24 h-24 rounded-3xl bg-brand-surface border border-white/10 mx-auto flex items-center justify-center text-zinc-500 shadow-ember">
          <ShoppingBag className="w-12 h-12 text-brand-orange animate-pulse" />
        </div>
        <div className="space-y-2">
          <span className="text-xs font-heading font-bold uppercase tracking-wider text-brand-orange">
            Empty Basket
          </span>
          <h1 className="font-heading font-black text-3xl sm:text-4xl text-white">
            Your Cart is Hungry!
          </h1>
          <p className="text-sm text-zinc-400 max-w-md mx-auto leading-relaxed">
            You haven't added any fiery bites yet. Browse our sizzling Karachi BBQ, Handis, Karahis, and loaded Zinger burgers!
          </p>
        </div>
        <div className="pt-2">
          <Button to="/menu" size="lg" icon={ArrowRight} iconPosition="right">
            Explore Hot Bites Menu
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Page Title & Clear Cart Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-orange animate-ping" />
            <span className="text-xs font-heading font-bold uppercase tracking-wider text-brand-orange">
              Order Review
            </span>
          </div>
          <h1 className="font-heading font-black text-2xl sm:text-4xl text-white mt-1">
            Your Food Basket
          </h1>
          <p className="text-xs text-zinc-400 mt-0.5">
            You have <strong className="text-white">{cartItems.length}</strong> customized item{cartItems.length > 1 ? 's' : ''} in your order
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowClearConfirm(true)}
          className="text-xs text-zinc-400 hover:text-red-400 transition-colors flex items-center gap-1.5 self-start sm:self-auto px-3 py-1.5 rounded-lg hover:bg-red-950/20 border border-transparent hover:border-red-500/30"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Clear All Items</span>
        </button>
      </div>

      {/* Free Delivery Progress Bar Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-[#181818] to-[#121212] border border-white/10 p-4 sm:p-5 shadow-lg space-y-3">
        <div className="flex items-center justify-between text-xs sm:text-sm">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-brand-orange/20 flex items-center justify-center text-brand-orange shrink-0">
              <Truck className="w-4 h-4" />
            </div>
            {isFreeDeliveryUnlocked ? (
              <span className="font-heading font-bold text-emerald-400 flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4" />
                <span>You've unlocked FREE Karachi Delivery! 🛵</span>
              </span>
            ) : (
              <span className="text-zinc-200">
                Add <strong className="text-brand-orange font-heading font-bold">Rs. {amountNeededForFreeDelivery.toLocaleString()}</strong> more for <strong className="text-emerald-400 font-bold">FREE Delivery</strong> across Karachi!
              </span>
            )}
          </div>
          <span className="font-heading font-bold text-xs text-zinc-400">
            {progressPercent}%
          </span>
        </div>

        {/* Progress Bar Track */}
        <div className="w-full h-2.5 rounded-full bg-zinc-800 overflow-hidden relative">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              isFreeDeliveryUnlocked
                ? 'bg-gradient-to-r from-emerald-500 to-teal-400 shadow-md'
                : 'bg-ember-gradient shadow-ember'
            }`}
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Cart Grid: Left Items List, Right Order Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Customized Line Items */}
        <div className="lg:col-span-8 space-y-4">
          {cartItems.map((cartItem) => (
            <div
              key={cartItem.cartItemId}
              className="p-4 sm:p-5 rounded-2xl bg-brand-surface/75 border border-white/10 hover:border-white/20 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm"
            >
              {/* Item Info */}
              <div className="flex items-start sm:items-center gap-4 min-w-0">
                <FoodImage
                  src={cartItem.item.image}
                  alt={cartItem.item.name}
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl shrink-0 border border-white/10"
                />

                <div className="space-y-1.5 min-w-0">
                  <div className="flex items-center gap-2">
                    <Link
                      to={`/product/${cartItem.item.id}`}
                      className="font-heading font-bold text-base text-white hover:text-brand-orange transition-colors truncate block"
                    >
                      {cartItem.item.name}
                    </Link>
                  </div>

                  {/* Portion & Custom Spice Info */}
                  <div className="flex flex-wrap items-center gap-1.5 text-xs">
                    {cartItem.selectedVariant && (
                      <span className="px-2 py-0.5 rounded-md bg-white/10 text-zinc-200 font-semibold text-[11px]">
                        {cartItem.selectedVariant.label}
                      </span>
                    )}

                    {cartItem.customSpice && cartItem.customSpice !== 'None' && (
                      <span className="px-2 py-0.5 rounded-md bg-orange-950/70 border border-orange-500/40 text-orange-300 font-semibold text-[11px] flex items-center gap-1">
                        <Flame className="w-3 h-3 text-brand-orange fill-brand-orange" />
                        <span>{cartItem.customSpice}</span>
                      </span>
                    )}

                    <span className="text-[11px] text-zinc-400">
                      Rs. {cartItem.unitPrice.toLocaleString()} each
                    </span>
                  </div>

                  {/* Add-ons List */}
                  {cartItem.selectedAddOns && cartItem.selectedAddOns.length > 0 && (
                    <div className="text-[11px] text-zinc-400">
                      <span className="text-zinc-500 font-medium">Add-ons: </span>
                      {cartItem.selectedAddOns.map((a) => (
                        <span key={a.id} className="text-brand-yellow font-medium mr-1.5">
                          +{a.label}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Special Kitchen Instructions */}
                  {cartItem.specialInstructions && (
                    <div className="text-[11px] text-amber-300/90 italic bg-amber-950/30 px-2 py-1 rounded-md border border-amber-500/20">
                      Note: "{cartItem.specialInstructions}"
                    </div>
                  )}
                </div>
              </div>

              {/* Quantity Controls & Line Subtotal */}
              <div className="flex items-center justify-between sm:justify-end gap-5 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-white/5">
                {/* Counter */}
                <div className="flex items-center border border-white/10 bg-brand-dark rounded-xl p-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => updateQuantity(cartItem.cartItemId, cartItem.quantity - 1)}
                    className="w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center text-zinc-300 hover:text-white transition-colors"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="font-heading font-bold text-sm px-3 text-white min-w-[28px] text-center">
                    {cartItem.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(cartItem.cartItemId, cartItem.quantity + 1)}
                    className="w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center text-zinc-300 hover:text-white transition-colors"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Subtotal for line item */}
                <div className="text-right min-w-[95px]">
                  <span className="text-[10px] text-zinc-500 uppercase tracking-wider block">Total</span>
                  <span className="font-heading font-extrabold text-base text-brand-orange">
                    Rs. {(cartItem.unitPrice * cartItem.quantity).toLocaleString()}
                  </span>
                </div>

                {/* Remove button */}
                <button
                  type="button"
                  onClick={() => removeFromCart(cartItem.cartItemId)}
                  className="p-2 text-zinc-400 hover:text-red-400 hover:bg-red-950/20 rounded-xl transition-colors"
                  title="Remove from cart"
                  aria-label="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}

          {/* Quick Nazimabad delivery info banner */}
          <div className="p-4 rounded-2xl bg-brand-orange/10 border border-brand-orange/20 text-xs text-zinc-300 flex items-center gap-3">
            <MapPin className="w-5 h-5 text-brand-orange shrink-0" />
            <span>
              Direct kitchen delivery from <strong>Plot 3-B, Nazimabad No. 5</strong> to Nazimabad, Liaquatabad, North Nazimabad, and across Karachi in 30–45 mins.
            </span>
          </div>

          <div className="pt-2">
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 text-xs font-semibold text-brand-orange hover:text-brand-yellow transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Add more spicy bites from Menu</span>
            </Link>
          </div>
        </div>

        {/* Right Column: Order Summary & Promo Code Sidebar */}
        <div className="lg:col-span-4">
          <div className="p-6 rounded-3xl bg-brand-surface/90 border border-white/10 space-y-6 sticky top-28 shadow-xl">
            <h3 className="font-heading font-bold text-lg text-white border-b border-white/10 pb-3 flex items-center justify-between">
              <span>Order Summary</span>
              <span className="text-xs text-zinc-400 font-normal">
                {cartItems.reduce((acc, i) => acc + i.quantity, 0)} items
              </span>
            </h3>

            {/* PROMO CODE INPUT BOX */}
            <div className="space-y-2">
              <label className="block text-xs font-heading font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5 text-brand-yellow" />
                <span>Voucher / Promo Code</span>
              </label>

              {promoCode ? (
                /* Active Promo Chip */
                <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/50 flex items-center justify-between text-xs animate-fadeIn">
                  <div className="space-y-0.5">
                    <div className="font-heading font-bold text-emerald-400 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{promoCode.code} Applied</span>
                    </div>
                    <p className="text-[11px] text-zinc-300">{promoCode.description}</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleRemovePromo}
                    className="p-1 text-zinc-400 hover:text-red-400 transition-colors"
                    title="Remove coupon"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                /* Promo Input Form */
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="e.g. HOTBITES10 or NAZIMABAD"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleApplyPromo();
                        }
                      }}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-brand-dark text-white placeholder-zinc-500 text-xs uppercase font-mono tracking-wider border border-brand-border focus:outline-none focus:border-brand-orange"
                    />
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => handleApplyPromo()}
                      disabled={!promoInput.trim()}
                      className="px-4 text-xs shrink-0"
                    >
                      Apply
                    </Button>
                  </div>

                  {/* Feedback Message */}
                  {promoFeedback && (
                    <div
                      className={`text-[11px] flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg ${
                        promoFeedback.success
                          ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-500/30'
                          : 'bg-red-950/60 text-red-300 border border-red-500/30'
                      }`}
                    >
                      {promoFeedback.success ? (
                        <CheckCircle className="w-3.5 h-3.5 shrink-0" />
                      ) : (
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      )}
                      <span>{promoFeedback.message}</span>
                    </div>
                  )}

                  {/* Quick Clickable Suggestions */}
                  <div className="pt-1 flex flex-wrap gap-1.5 text-[10px]">
                    <span className="text-zinc-500 self-center">Try:</span>
                    <button
                      type="button"
                      onClick={() => handleApplyPromo('HOTBITES10')}
                      className="px-2 py-0.5 rounded bg-brand-dark border border-white/10 hover:border-brand-orange text-zinc-300 font-mono hover:text-white"
                    >
                      HOTBITES10 (10% Off)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleApplyPromo('NAZIMABAD')}
                      className="px-2 py-0.5 rounded bg-brand-dark border border-white/10 hover:border-brand-orange text-zinc-300 font-mono hover:text-white"
                    >
                      NAZIMABAD (Free Delivery)
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Calculations Breakdown */}
            <div className="space-y-3 text-sm pt-2 border-t border-white/10">
              <div className="flex justify-between text-zinc-400">
                <span>Items Subtotal</span>
                <span className="text-white font-medium">Rs. {subtotal.toLocaleString()}</span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between text-emerald-400 font-medium text-xs">
                  <span className="flex items-center gap-1">
                    <Tag className="w-3 h-3" />
                    <span>Promo Discount ({promoCode?.code})</span>
                  </span>
                  <span>-Rs. {discount.toLocaleString()}</span>
                </div>
              )}

              <div className="flex justify-between text-zinc-400">
                <span className="flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-brand-yellow" />
                  <span>Karachi Delivery Fee</span>
                </span>
                <span className="text-white font-medium">
                  {deliveryFee === 0 ? (
                    <span className="text-emerald-400 font-bold">
                      FREE {promoCode?.code === 'NAZIMABAD' ? '(Voucher)' : '(> Rs. 2,000)'}
                    </span>
                  ) : (
                    `Rs. ${deliveryFee}`
                  )}
                </span>
              </div>

              <div className="pt-3 border-t border-white/10 flex justify-between items-baseline">
                <div>
                  <span className="font-heading font-bold text-base text-white block">Grand Total</span>
                  <span className="text-[11px] text-zinc-400">All Taxes & Packaging Included</span>
                </div>
                <span className="font-heading font-black text-2xl text-brand-orange">
                  Rs. {grandTotal.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Proceed to Checkout CTA */}
            <Button
              to="/checkout"
              variant="primary"
              size="lg"
              fullWidth
              icon={ArrowRight}
              iconPosition="right"
              className="text-base py-3.5"
            >
              Proceed to Checkout
            </Button>

            <div className="text-[11px] text-zinc-500 text-center space-y-1">
              <div className="flex items-center justify-center gap-1.5 text-emerald-400">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Hot Bites Freshness Guarantee</span>
              </div>
              <p>Hot, fresh, & tamper-sealed food guaranteed across Karachi.</p>
            </div>
          </div>
        </div>
      </div>

      {/* CLEAR CART CONFIRMATION MODAL */}
      {showClearConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-sm rounded-3xl bg-[#181818] border border-white/20 p-6 space-y-4 shadow-2xl">
            <div className="w-12 h-12 rounded-2xl bg-red-950/80 border border-red-500/40 mx-auto flex items-center justify-center text-red-400">
              <Trash2 className="w-6 h-6" />
            </div>
            <div className="text-center space-y-1">
              <h3 className="font-heading font-bold text-lg text-white">Empty Your Cart?</h3>
              <p className="text-xs text-zinc-400">
                Are you sure you want to remove all {cartItems.length} customized dishes from your order?
              </p>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <Button
                variant="ghost"
                size="md"
                fullWidth
                onClick={() => setShowClearConfirm(false)}
              >
                Keep Items
              </Button>
              <Button
                variant="danger"
                size="md"
                fullWidth
                onClick={() => {
                  clearCart();
                  setShowClearConfirm(false);
                }}
              >
                Yes, Empty Cart
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
