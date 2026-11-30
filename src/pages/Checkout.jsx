import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, MapPin, Phone, CreditCard, Banknote, CheckCircle, Info } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { RESTAURANT_INFO } from '../data/menuData';
import Button from '../components/ui/Button';

const Checkout = () => {
  const { cartItems, getCartTotal, clearCart } = useCart();
  const subtotal = getCartTotal();
  const deliveryFee = subtotal >= 2000 || subtotal === 0 ? 0 : RESTAURANT_INFO.deliveryFee;
  const grandTotal = subtotal + (subtotal > 0 ? deliveryFee : 0);

  const [orderPlaced, setOrderPlaced] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    address: '',
    sector: 'Nazimabad No. 5',
    instructions: '',
    paymentMethod: 'cod',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setOrderPlaced(true);
    // In Phase 3, this will send the order payload to the backend/WhatsApp
  };

  if (orderPlaced) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-emerald-950/80 border border-emerald-500/50 mx-auto flex items-center justify-center text-emerald-400 shadow-xl animate-bounce">
          <CheckCircle className="w-10 h-10" />
        </div>
        <div className="space-y-2">
          <h1 className="font-heading font-black text-2xl sm:text-3xl text-white">
            Order Request Received!
          </h1>
          <p className="text-sm text-zinc-300">
            Thank you, <strong className="text-white">{formData.fullName || 'Customer'}</strong>! Hot Bites Nazimabad kitchen has received your order request.
          </p>
          <div className="p-4 rounded-xl bg-brand-surface border border-white/10 text-xs text-zinc-400 max-w-md mx-auto text-left space-y-1 mt-4">
            <div><strong>Location:</strong> {formData.address || 'Nazimabad No. 5, Karachi'}</div>
            <div><strong>Estimated Time:</strong> 30-45 mins</div>
            <div><strong>Total Due:</strong> Rs. {grandTotal.toLocaleString()} (Cash on Delivery)</div>
          </div>
        </div>
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button
            variant="whatsapp"
            as="a"
            href={`https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(`Hi Hot Bites, I just placed an order for Rs. ${grandTotal} to ${formData.address || 'Nazimabad'}. Please confirm!`)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Confirm on WhatsApp
          </Button>
          <Button
            to="/menu"
            variant="secondary"
            onClick={() => {
              clearCart();
              setOrderPlaced(false);
            }}
          >
            Return to Menu
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Back button */}
      <div>
        <Link
          to="/cart"
          className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-brand-orange transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Cart</span>
        </Link>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-4">
        <div>
          <h1 className="font-heading font-black text-2xl sm:text-4xl text-white">
            Delivery Checkout
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Complete your Karachi delivery details below
          </p>
        </div>

        {/* Phase 1 architectural badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-orange/15 border border-brand-orange/30 text-brand-orange text-xs font-medium">
          <Info className="w-3.5 h-3.5" />
          <span>Phase 1 Architecture Shell</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Form */}
        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Customer Details Box */}
            <div className="p-6 rounded-3xl bg-brand-surface/70 border border-white/10 space-y-4">
              <h2 className="font-heading font-bold text-base text-white flex items-center gap-2">
                <MapPin className="w-4 h-4 text-brand-orange" />
                <span>1. Contact & Nazimabad / Karachi Address</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-zinc-300">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Hammad Khan"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-brand-dark text-white text-xs border border-brand-border focus:outline-none focus:border-brand-orange"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-zinc-300">Phone Number (Karachi)</label>
                  <input
                    type="tel"
                    required
                    placeholder="0300-1234567"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-brand-dark text-white text-xs border border-brand-border focus:outline-none focus:border-brand-orange"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-zinc-300">Area / Sector</label>
                <select
                  value={formData.sector}
                  onChange={(e) => setFormData({ ...formData, sector: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-brand-dark text-white text-xs border border-brand-border focus:outline-none focus:border-brand-orange"
                >
                  <option value="Nazimabad No. 5">Nazimabad No. 5 (Primary Hub)</option>
                  <option value="Nazimabad No. 1, 2, 3, 4">Nazimabad (Other Blocks)</option>
                  <option value="North Nazimabad">North Nazimabad (Block A-N)</option>
                  <option value="Liaquatabad">Liaquatabad / Daak Khana</option>
                  <option value="Gulbahar">Gulbahar / Golimar</option>
                  <option value="Federal B Area">Federal B Area</option>
                  <option value="Other Karachi Location">Other Karachi Location</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-zinc-300">Detailed Street Address / House / Flat</label>
                <textarea
                  required
                  rows="2"
                  placeholder="House #, Street, Near landmark..."
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-brand-dark text-white text-xs border border-brand-border focus:outline-none focus:border-brand-orange"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-zinc-300">Rider Special Instructions (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. Ring bell twice, call upon arrival..."
                  value={formData.instructions}
                  onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-brand-dark text-white text-xs border border-brand-border focus:outline-none focus:border-brand-orange"
                />
              </div>
            </div>

            {/* Payment Options Box */}
            <div className="p-6 rounded-3xl bg-brand-surface/70 border border-white/10 space-y-4">
              <h2 className="font-heading font-bold text-base text-white flex items-center gap-2">
                <Banknote className="w-4 h-4 text-emerald-400" />
                <span>2. Payment Method</span>
              </h2>

              <div className="space-y-2">
                <label className="p-3.5 rounded-xl border border-brand-orange bg-brand-orange/10 flex items-center justify-between cursor-pointer">
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment"
                      checked={formData.paymentMethod === 'cod'}
                      onChange={() => setFormData({ ...formData, paymentMethod: 'cod' })}
                      className="accent-brand-orange"
                    />
                    <div>
                      <span className="font-heading font-bold text-xs text-white block">
                        Cash on Delivery (COD)
                      </span>
                      <span className="text-[11px] text-zinc-400">
                        Pay in cash when rider delivers to your doorstep in Karachi
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-brand-orange">Recommended</span>
                </label>

                <label className="p-3.5 rounded-xl border border-white/10 bg-brand-dark/60 flex items-center justify-between cursor-pointer opacity-75 hover:opacity-100">
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment"
                      checked={formData.paymentMethod === 'digital'}
                      onChange={() => setFormData({ ...formData, paymentMethod: 'digital' })}
                      className="accent-brand-orange"
                    />
                    <div>
                      <span className="font-heading font-bold text-xs text-white block">
                        EasyPaisa / JazzCash / Bank Transfer
                      </span>
                      <span className="text-[11px] text-zinc-400">
                        Transfer to 0309-2792622 upon order confirmation
                      </span>
                    </div>
                  </div>
                  <span className="text-[11px] text-zinc-400">Direct Pay</span>
                </label>
              </div>
            </div>

            <Button type="submit" variant="primary" size="lg" fullWidth>
              Place Order • Rs. {grandTotal.toLocaleString()}
            </Button>
          </form>
        </div>

        {/* Right Summary */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-3xl bg-brand-surface/90 border border-white/10 space-y-4">
            <h3 className="font-heading font-bold text-base text-white border-b border-white/10 pb-3">
              Order Review ({cartItems.length} {cartItems.length === 1 ? 'item' : 'items'})
            </h3>

            {cartItems.length > 0 ? (
              <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                {cartItems.map((ci) => (
                  <div key={ci.cartItemId} className="flex items-center justify-between text-xs">
                    <div>
                      <span className="text-white font-medium">{ci.item.name}</span>
                      <span className="text-zinc-500 ml-1.5">x {ci.quantity}</span>
                      <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-zinc-400 mt-0.5">
                        {ci.selectedVariant && <span>{ci.selectedVariant.label}</span>}
                        {ci.customSpice && ci.customSpice !== 'None' && (
                          <span className="text-brand-orange">({ci.customSpice})</span>
                        )}
                        {ci.selectedAddOns?.length > 0 && (
                          <span>+{ci.selectedAddOns.length} extra</span>
                        )}
                      </div>
                    </div>
                    <span className="font-bold text-white">
                      Rs. {(ci.unitPrice * ci.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-xs text-zinc-500 py-4 text-center">
                No items in cart.{' '}
                <Link to="/menu" className="text-brand-orange underline">
                  Add some delicious bites!
                </Link>
              </div>
            )}

            <div className="pt-3 border-t border-white/10 space-y-2 text-xs">
              <div className="flex justify-between text-zinc-400">
                <span>Subtotal</span>
                <span className="text-white font-medium">Rs. {subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Delivery Charge (Nazimabad)</span>
                <span className="text-white font-medium">
                  {deliveryFee === 0 ? 'FREE' : `Rs. ${deliveryFee}`}
                </span>
              </div>
              <div className="pt-2 border-t border-white/10 flex justify-between items-baseline font-bold text-sm text-white">
                <span>Grand Total:</span>
                <span className="text-brand-orange text-lg font-black">
                  Rs. {grandTotal.toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
