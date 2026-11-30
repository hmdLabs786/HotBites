import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, ArrowLeft, ShieldCheck, MapPin } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { RESTAURANT_INFO } from '../data/menuData';
import Button from '../components/ui/Button';
import FoodImage from '../components/ui/FoodImage';

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart, clearCart, getCartTotal } = useCart();

  const subtotal = getCartTotal();
  const deliveryFee = subtotal >= 2000 || subtotal === 0 ? 0 : RESTAURANT_INFO.deliveryFee;
  const grandTotal = subtotal + (subtotal > 0 ? deliveryFee : 0);

  if (cartItems.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-20 h-20 rounded-3xl bg-brand-surface border border-white/10 mx-auto flex items-center justify-center text-zinc-500 shadow-xl">
          <ShoppingBag className="w-10 h-10 text-brand-orange" />
        </div>
        <div className="space-y-2">
          <h1 className="font-heading font-black text-2xl sm:text-3xl text-white">
            Your Cart is Empty
          </h1>
          <p className="text-sm text-zinc-400 max-w-md mx-auto">
            You haven't added any fiery bites yet. Check out our Burgers, BBQ, Karahi, and Biryani in Nazimabad!
          </p>
        </div>
        <Button to="/menu" size="lg" icon={ArrowRight} iconPosition="right">
          Explore Hot Bites Menu
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Page Title & Back */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <h1 className="font-heading font-black text-2xl sm:text-4xl text-white">
            Your Food Basket
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Review your order before proceeding to delivery checkout
          </p>
        </div>

        <button
          type="button"
          onClick={clearCart}
          className="text-xs text-zinc-400 hover:text-red-400 transition-colors flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Clear All Items</span>
        </button>
      </div>

      {/* Cart Grid: Items on Left, Order Summary on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Cart Items List */}
        <div className="lg:col-span-8 space-y-4">
          {cartItems.map((cartItem) => (
            <div
              key={cartItem.cartItemId}
              className="p-4 sm:p-5 rounded-2xl bg-brand-surface/70 border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              {/* Product Info */}
              <div className="flex items-center gap-4">
                <FoodImage
                  src={cartItem.item.image}
                  alt={cartItem.item.name}
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl shrink-0 border border-white/10"
                />
                <div className="space-y-1">
                  <Link
                    to={`/product/${cartItem.item.id}`}
                    className="font-heading font-bold text-base text-white hover:text-brand-orange transition-colors"
                  >
                    {cartItem.item.name}
                  </Link>

                  {/* Portion & Custom Spice Info */}
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    {cartItem.selectedVariant && (
                      <span className="text-brand-orange font-medium">
                        {cartItem.selectedVariant.label}
                      </span>
                    )}
                    {cartItem.customSpice && cartItem.customSpice !== 'None' && (
                      <span className="px-1.5 py-0.5 rounded bg-orange-950/60 border border-orange-500/30 text-orange-300 text-[10px]">
                        🔥 {cartItem.customSpice}
                      </span>
                    )}
                  </div>

                  {/* Add-ons list */}
                  {cartItem.selectedAddOns && cartItem.selectedAddOns.length > 0 && (
                    <div className="text-[11px] text-zinc-400">
                      Add-ons: {cartItem.selectedAddOns.map((a) => a.label).join(', ')}
                    </div>
                  )}

                  {/* Special Kitchen Instructions */}
                  {cartItem.specialInstructions && (
                    <div className="text-[11px] text-amber-300/90 italic">
                      Note: "{cartItem.specialInstructions}"
                    </div>
                  )}

                  <div className="text-xs text-zinc-400">
                    Rs. {cartItem.unitPrice.toLocaleString()} each
                  </div>
                </div>
              </div>

              {/* Quantity Controls & Total */}
              <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-white/5">
                {/* Counter */}
                <div className="flex items-center border border-white/10 bg-brand-dark rounded-xl p-1">
                  <button
                    type="button"
                    onClick={() => updateQuantity(cartItem.cartItemId, cartItem.quantity - 1)}
                    className="w-7 h-7 rounded-lg hover:bg-white/10 flex items-center justify-center text-zinc-300 hover:text-white"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="font-heading font-bold text-sm px-3 text-white">
                    {cartItem.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(cartItem.cartItemId, cartItem.quantity + 1)}
                    className="w-7 h-7 rounded-lg hover:bg-white/10 flex items-center justify-center text-zinc-300 hover:text-white"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Subtotal for line item */}
                <div className="text-right min-w-[90px]">
                  <span className="text-[10px] text-zinc-500 uppercase block">Subtotal</span>
                  <span className="font-heading font-bold text-base text-white">
                    Rs. {(cartItem.unitPrice * cartItem.quantity).toLocaleString()}
                  </span>
                </div>

                {/* Remove button */}
                <button
                  type="button"
                  onClick={() => removeFromCart(cartItem.cartItemId)}
                  className="p-2 text-zinc-400 hover:text-red-400 hover:bg-red-950/20 rounded-lg transition-colors"
                  aria-label="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}

          {/* Quick Note about Nazimabad delivery */}
          <div className="p-4 rounded-xl bg-brand-orange/10 border border-brand-orange/20 text-xs text-zinc-300 flex items-center gap-3">
            <MapPin className="w-5 h-5 text-brand-orange shrink-0" />
            <span>Delivering across <strong>Nazimabad, North Nazimabad, Liaquatabad</strong> in 30-45 minutes.</span>
          </div>

          <div>
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 text-xs font-semibold text-brand-orange hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Add more items from Menu</span>
            </Link>
          </div>
        </div>

        {/* Order Summary Card */}
        <div className="lg:col-span-4">
          <div className="p-6 rounded-3xl bg-brand-surface/90 border border-white/10 space-y-6 sticky top-28">
            <h3 className="font-heading font-bold text-lg text-white border-b border-white/10 pb-3">
              Order Summary
            </h3>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-zinc-400">
                <span>Items Subtotal</span>
                <span className="text-white font-medium">Rs. {subtotal.toLocaleString()}</span>
              </div>

              <div className="flex justify-between text-zinc-400">
                <span>Karachi Rider Fee</span>
                <span className="text-white font-medium">
                  {deliveryFee === 0 ? (
                    <span className="text-emerald-400 font-bold">FREE (Orders &gt; Rs. 2000)</span>
                  ) : (
                    `Rs. ${deliveryFee}`
                  )}
                </span>
              </div>

              <div className="pt-3 border-t border-white/10 flex justify-between items-baseline">
                <div>
                  <span className="font-heading font-bold text-base text-white block">Total Amount</span>
                  <span className="text-[11px] text-zinc-400">Cash on Delivery (COD)</span>
                </div>
                <span className="font-heading font-black text-2xl text-brand-orange">
                  Rs. {grandTotal.toLocaleString()}
                </span>
              </div>
            </div>

            <Button
              to="/checkout"
              variant="primary"
              size="lg"
              fullWidth
              icon={ArrowRight}
              iconPosition="right"
            >
              Proceed to Checkout
            </Button>

            <div className="text-[11px] text-zinc-500 text-center space-y-1">
              <div className="flex items-center justify-center gap-1.5 text-emerald-400">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Hot Bites Freshness Guarantee</span>
              </div>
              <p>Hot, fresh, & tamper-sealed food guaranteed.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
