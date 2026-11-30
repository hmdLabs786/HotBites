import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ShieldCheck,
  MapPin,
  Phone,
  CreditCard,
  Banknote,
  CheckCircle2,
  AlertCircle,
  Truck,
  ShoppingBag,
  Flame,
  Printer,
  MessageSquare,
  Clock,
  Sparkles,
  Info,
  ChevronRight,
  User,
  Building,
  FileText
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { RESTAURANT_INFO } from '../data/menuData';
import Button from '../components/ui/Button';
import FoodImage from '../components/ui/FoodImage';
import {
  sanitizeName,
  sanitizePhone,
  sanitizeAddress,
  sanitizeInstructions
} from '../utils/sanitize';
import usePageTitle from '../utils/usePageTitle';

const KARACHI_AREAS = [
  'Nazimabad No. 5 (Primary Hub)',
  'Nazimabad No. 1, 2, 3, 4',
  'North Nazimabad (Block A to T)',
  'Liaquatabad / Daak Khana',
  'Gulbahar / Golimar',
  'Federal B Area (Block 1 to 20)',
  'Buffer Zone / Shadman Town',
  'Gulshan-e-Iqbal',
  'Gulistan-e-Johar',
  'PECHS / Tariq Road',
  'Clifton / DHA Karachi',
  'Other Karachi Location'
];

// Helper: Pakistani Mobile Phone Validator
const isValidPakistaniMobile = (phoneStr) => {
  if (!phoneStr) return false;
  const clean = phoneStr.replace(/[\s-]/g, '');
  return /^((\+923|03|923)\d{9})$/.test(clean);
};

// Helper: Full Name Validator
const isValidFullName = (nameStr) => {
  if (!nameStr) return false;
  const trimmed = nameStr.trim();
  if (trimmed.length < 3) return false;
  return /^[a-zA-Z\s]+$/.test(trimmed);
};

const Checkout = () => {
  const navigate = useNavigate();
  const {
    cartItems,
    getCartTotal,
    promoCode,
    calculateDiscount,
    calculateDeliveryFee,
    calculateGrandTotal,
    clearCart,
    lastOrder,
    setLastOrder
  } = useCart();

  // Order Type: 'delivery' | 'pickup'
  const [orderType, setOrderType] = useState('delivery');

  // Customer form inputs
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    alternatePhone: '',
    sector: KARACHI_AREAS[0],
    address: '',
    instructions: '',
    paymentMethod: 'cod', // 'cod' | 'online'
  });

  // Validation errors map
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Active or completed order state
  const [completedOrder, setCompletedOrder] = useState(lastOrder || null);

  usePageTitle(
    completedOrder
      ? `Order Confirmed ${completedOrder.orderId} | Hot Bites Karachi`
      : 'Secure Delivery Checkout | Hot Bites Karachi',
    'Complete your Karachi delivery details and place your order with Cash on Delivery or Online Transfer.'
  );

  const subtotal = getCartTotal();
  const discount = calculateDiscount(subtotal);
  const deliveryFee = calculateDeliveryFee(subtotal, orderType);
  const grandTotal = calculateGrandTotal(subtotal, orderType);

  // Real-time validation field checker
  const validateField = (field, value) => {
    let error = null;

    if (field === 'fullName') {
      if (!value || !value.trim()) {
        error = 'Full Name is required.';
      } else if (value.trim().length < 3) {
        error = 'Name must be at least 3 characters long.';
      } else if (!/^[a-zA-Z\s]+$/.test(value.trim())) {
        error = 'Name can only contain letters and spaces (no numbers/symbols).';
      }
    }

    if (field === 'phone') {
      if (!value || !value.trim()) {
        error = 'Pakistani Mobile Number is required.';
      } else if (!isValidPakistaniMobile(value)) {
        error = 'Enter a valid 11-digit mobile number (e.g. 0300-1234567 or +923092792622).';
      }
    }

    if (field === 'alternatePhone') {
      if (value && value.trim()) {
        if (!isValidPakistaniMobile(value)) {
          error = 'Alternate phone must be a valid Pakistani mobile number.';
        } else if (value.replace(/[\s-]/g, '') === formData.phone.replace(/[\s-]/g, '')) {
          error = 'Alternate phone cannot be identical to primary mobile number.';
        }
      }
    }

    if (field === 'address' && orderType === 'delivery') {
      if (!value || !value.trim()) {
        error = 'Street address and nearest landmark are required.';
      } else if (value.trim().length < 12) {
        error = 'Please enter a complete address with house/street & landmark (minimum 12 characters).';
      }
    }

    return error;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (touched[name]) {
      const error = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const error = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  // Switch Order Type
  const handleOrderTypeChange = (type) => {
    setOrderType(type);
    if (type === 'pickup') {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.address;
        return next;
      });
    }
  };

  // Form submit handler with strict validation
  const handleSubmitOrder = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const validationErrors = {};
    const nameErr = validateField('fullName', formData.fullName);
    if (nameErr) validationErrors.fullName = nameErr;

    const phoneErr = validateField('phone', formData.phone);
    if (phoneErr) validationErrors.phone = phoneErr;

    const altErr = validateField('alternatePhone', formData.alternatePhone);
    if (altErr) validationErrors.alternatePhone = altErr;

    if (orderType === 'delivery') {
      const addrErr = validateField('address', formData.address);
      if (addrErr) validationErrors.address = addrErr;
    }

    setTouched({
      fullName: true,
      phone: true,
      alternatePhone: true,
      address: true,
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setIsSubmitting(false);
      // Smooth scroll to first error
      window.scrollTo({ top: 180, behavior: 'smooth' });
      return;
    }

    // Success: Generate Order Record
    const orderId = `#HB-${Math.floor(1000 + Math.random() * 9000)}`;
    const cleanFullName = sanitizeName(formData.fullName, 50);
    const cleanPhone = sanitizePhone(formData.phone, 20);
    const cleanAltPhone = formData.alternatePhone ? sanitizePhone(formData.alternatePhone, 20) : null;
    const cleanAddress = orderType === 'delivery' ? sanitizeAddress(formData.address, 200) : 'Pickup Counter, Plot 3-B, Nazimabad No. 5, Karachi';
    const cleanInstructions = formData.instructions ? sanitizeInstructions(formData.instructions, 120) : null;

    const placedOrder = {
      orderId,
      orderType,
      customer: {
        fullName: cleanFullName,
        phone: cleanPhone,
        alternatePhone: cleanAltPhone,
        sector: orderType === 'delivery' ? formData.sector : 'Nazimabad No. 5 (Branch Counter)',
        address: cleanAddress,
        instructions: cleanInstructions,
      },
      items: [...cartItems],
      subtotal,
      discount,
      promoCode,
      deliveryFee,
      grandTotal,
      paymentMethod: formData.paymentMethod,
      estimatedTime: orderType === 'delivery' ? '35–45 mins' : '20–25 mins',
      placedAt: new Date().toISOString(),
    };

    setCompletedOrder(placedOrder);
    setLastOrder(placedOrder);
    clearCart();
    setIsSubmitting(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Format WhatsApp message string
  const generateWhatsAppUrl = (order) => {
    let msg = `🔥 *HOT BITES — NEW ORDER RECEIPT* 🔥\n`;
    msg += `*Order Reference:* ${order.orderId}\n`;
    msg += `*Order Type:* ${order.orderType === 'delivery' ? '🛵 Home Delivery' : '🛍️ Self-Pickup (Nazimabad No. 5)'}\n`;
    msg += `*Estimated Time:* ${order.estimatedTime}\n`;
    msg += `*Placed At:* ${new Date(order.placedAt).toLocaleTimeString('en-PK', { hour: '2-digit', minute: '2-digit' })}\n`;
    msg += `----------------------------------------\n`;
    msg += `*CUSTOMER DETAILS:*\n`;
    msg += `• Name: ${order.customer.fullName}\n`;
    msg += `• Phone: ${order.customer.phone}\n`;
    if (order.customer.alternatePhone) {
      msg += `• Alt Phone: ${order.customer.alternatePhone}\n`;
    }
    if (order.orderType === 'delivery') {
      msg += `• Area: ${order.customer.sector}\n`;
      msg += `• Address: ${order.customer.address}\n`;
    } else {
      msg += `• Pickup Point: Plot 3-B, Nazimabad No. 5, Karachi\n`;
    }
    if (order.customer.instructions) {
      msg += `• Rider/Kitchen Note: "${order.customer.instructions}"\n`;
    }
    msg += `----------------------------------------\n`;
    msg += `*ORDERED ITEMS:*\n`;

    order.items.forEach((item, index) => {
      msg += `${index + 1}. *${item.quantity}x ${item.item.name}*\n`;
      if (item.selectedVariant) {
        msg += `   • Portion: ${item.selectedVariant.label}\n`;
      }
      if (item.customSpice && item.customSpice !== 'None') {
        msg += `   • Heat Level: ${item.customSpice}\n`;
      }
      if (item.selectedAddOns && item.selectedAddOns.length > 0) {
        msg += `   • Extras: ${item.selectedAddOns.map((a) => `${a.label} (+Rs. ${a.price})`).join(', ')}\n`;
      }
      if (item.specialInstructions) {
        msg += `   • Chef Note: "${item.specialInstructions}"\n`;
      }
      msg += `   • Item Total: Rs. ${(item.unitPrice * item.quantity).toLocaleString()}\n\n`;
    });

    msg += `----------------------------------------\n`;
    msg += `*Subtotal:* Rs. ${order.subtotal.toLocaleString()}\n`;
    if (order.discount > 0) {
      msg += `*Voucher Discount (${order.promoCode?.code}):* -Rs. ${order.discount.toLocaleString()}\n`;
    }
    msg += `*Delivery Fee:* ${order.deliveryFee === 0 ? 'FREE' : `Rs. ${order.deliveryFee}`}\n`;
    msg += `*GRAND TOTAL:* Rs. ${order.grandTotal.toLocaleString()}\n`;
    msg += `*Payment:* ${order.paymentMethod === 'cod' ? (order.orderType === 'pickup' ? 'Cash at Counter' : 'Cash on Delivery (COD)') : 'Online Transfer (JazzCash/EasyPaisa/Bank)'}\n`;
    msg += `----------------------------------------\n`;
    msg += `_Please confirm my order and start kitchen preparation. Thank you!_`;

    return `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  };

  // ================= SCENARIO 1: COMPLETED ORDER CONFIRMATION SCREEN =================
  if (completedOrder) {
    const isDelivery = completedOrder.orderType === 'delivery';

    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 print:p-0 print:m-0">
        {/* Animated Confirmation Header */}
        <div className="rounded-3xl bg-gradient-to-br from-[#1c1c1c] via-[#141414] to-[#0d0d0d] border border-brand-orange/40 p-8 sm:p-10 text-center space-y-4 shadow-ember relative overflow-hidden print:border-black print:bg-white print:text-black">
          {/* Flame Icon Background Glow */}
          <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-brand-orange to-brand-yellow mx-auto flex items-center justify-center text-white shadow-ember animate-bounce print:hidden">
            <Flame className="w-10 h-10 fill-white" />
          </div>

          <div className="space-y-1">
            <span className="text-xs font-heading font-bold uppercase tracking-widest text-brand-yellow">
              Order Confirmed & Sizzling
            </span>
            <h1 className="font-heading font-black text-2xl sm:text-4xl text-white tracking-tight print:text-black">
              Your Food is Hitting the Flame! 🔥
            </h1>
            <p className="text-xs sm:text-sm text-zinc-300 max-w-xl mx-auto print:text-zinc-700">
              Hot Bites Nazimabad No. 5 kitchen has received your order request and the coals are glowing hot.
            </p>
          </div>

          {/* Reference ID Pill */}
          <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-brand-surface/90 border border-white/10 text-sm font-heading font-bold print:border-black print:bg-zinc-100 print:text-black">
            <span className="text-zinc-400">Order Reference:</span>
            <span className="text-brand-orange text-lg font-black">{completedOrder.orderId}</span>
          </div>

          {/* WhatsApp Primary Call To Action */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3 print:hidden">
            <a
              href={generateWhatsAppUrl(completedOrder)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-heading font-bold text-sm shadow-xl shadow-emerald-950/60 transition-transform hover:scale-[1.02] border-2 border-white/20"
            >
              <MessageSquare className="w-5 h-5 fill-white text-[#25D366]" />
              <span>Send Order on WhatsApp ({RESTAURANT_INFO.phoneDisplay})</span>
            </a>

            <Button
              variant="secondary"
              size="md"
              icon={Printer}
              onClick={() => window.print()}
              className="w-full sm:w-auto text-xs"
            >
              Print / Save Receipt
            </Button>
          </div>
        </div>

        {/* Itemized Order Receipt Card */}
        <div id="printable-receipt" className="p-6 sm:p-8 rounded-3xl bg-brand-surface/80 border border-white/10 space-y-6 print:border-black print:bg-white print:text-black print:p-0">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-white/10 gap-3 print:border-black">
            <div>
              <h2 className="font-heading font-extrabold text-xl text-white print:text-black">
                Hot Bites Karachi Receipt
              </h2>
              <p className="text-xs text-zinc-400 print:text-zinc-600">
                Plot 3-B, Nazimabad No. 5, Karachi • Helpline: {RESTAURANT_INFO.phone}
              </p>
            </div>
            <div className="text-right text-xs text-zinc-400 print:text-zinc-600">
              <div>Placed: {new Date(completedOrder.placedAt).toLocaleString('en-PK')}</div>
              <div className="text-emerald-400 font-bold print:text-black">
                Est. Time: {completedOrder.estimatedTime}
              </div>
            </div>
          </div>

          {/* Customer & Delivery Summary Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-brand-dark/80 border border-white/5 space-y-1.5 print:border-zinc-300 print:bg-zinc-50 print:text-black">
              <h3 className="font-heading font-bold text-white uppercase text-[11px] text-zinc-400 print:text-black">
                Customer Details
              </h3>
              <div className="text-white font-bold text-sm print:text-black">{completedOrder.customer.fullName}</div>
              <div className="text-zinc-300 print:text-zinc-700">Phone: {completedOrder.customer.phone}</div>
              {completedOrder.customer.alternatePhone && (
                <div className="text-zinc-300 print:text-zinc-700">Alt Phone: {completedOrder.customer.alternatePhone}</div>
              )}
            </div>

            <div className="p-4 rounded-2xl bg-brand-dark/80 border border-white/5 space-y-1.5 print:border-zinc-300 print:bg-zinc-50 print:text-black">
              <h3 className="font-heading font-bold text-white uppercase text-[11px] text-zinc-400 print:text-black">
                {isDelivery ? 'Delivery Destination' : 'Counter Pickup'}
              </h3>
              <div className="text-white font-bold text-sm flex items-center gap-1.5 print:text-black">
                {isDelivery ? <Truck className="w-4 h-4 text-brand-orange" /> : <Building className="w-4 h-4 text-brand-yellow" />}
                <span>{isDelivery ? completedOrder.customer.sector : 'Nazimabad No. 5 Branch'}</span>
              </div>
              <div className="text-zinc-300 print:text-zinc-700">{completedOrder.customer.address}</div>
              {completedOrder.customer.instructions && (
                <div className="text-[11px] text-amber-300 italic pt-1 print:text-zinc-800">
                  Note: "{completedOrder.customer.instructions}"
                </div>
              )}
            </div>
          </div>

          {/* Itemized List */}
          <div className="space-y-3 pt-2">
            <h3 className="font-heading font-bold text-sm text-white uppercase tracking-wider print:text-black">
              Ordered Dishes ({completedOrder.items.length})
            </h3>

            <div className="divide-y divide-white/5 border-y border-white/10 print:border-black print:divide-zinc-200">
              {completedOrder.items.map((ci, idx) => (
                <div key={ci.cartItemId || idx} className="py-3.5 flex items-start justify-between gap-4 text-xs">
                  <div className="space-y-1">
                    <div className="font-heading font-bold text-sm text-white print:text-black">
                      {ci.quantity}x {ci.item.name}
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-zinc-400 print:text-zinc-600">
                      {ci.selectedVariant && (
                        <span className="px-1.5 py-0.5 rounded bg-white/10 text-zinc-200 print:border print:border-zinc-300">
                          {ci.selectedVariant.label}
                        </span>
                      )}
                      {ci.customSpice && ci.customSpice !== 'None' && (
                        <span className="text-brand-orange font-semibold">
                          🔥 {ci.customSpice}
                        </span>
                      )}
                      {ci.selectedAddOns?.length > 0 && (
                        <span>+{ci.selectedAddOns.map((a) => a.label).join(', ')}</span>
                      )}
                    </div>

                    {ci.specialInstructions && (
                      <div className="text-[11px] text-amber-300 italic">
                        Chef Note: "{ci.specialInstructions}"
                      </div>
                    )}
                  </div>

                  <div className="text-right shrink-0">
                    <span className="font-heading font-bold text-sm text-white print:text-black">
                      Rs. {(ci.unitPrice * ci.quantity).toLocaleString()}
                    </span>
                    <div className="text-[10px] text-zinc-500">Rs. {ci.unitPrice} each</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Price Calculation Summary */}
          <div className="pt-2 space-y-2 text-xs">
            <div className="flex justify-between text-zinc-400 print:text-zinc-700">
              <span>Items Subtotal:</span>
              <span className="text-white font-medium print:text-black">
                Rs. {completedOrder.subtotal.toLocaleString()}
              </span>
            </div>

            {completedOrder.discount > 0 && (
              <div className="flex justify-between text-emerald-400 font-semibold print:text-black">
                <span>Voucher Discount ({completedOrder.promoCode?.code}):</span>
                <span>-Rs. {completedOrder.discount.toLocaleString()}</span>
              </div>
            )}

            <div className="flex justify-between text-zinc-400 print:text-zinc-700">
              <span>{isDelivery ? 'Karachi Delivery Rider Fee:' : 'Counter Pickup Fee:'}</span>
              <span className="text-white font-medium print:text-black">
                {completedOrder.deliveryFee === 0 ? 'FREE' : `Rs. ${completedOrder.deliveryFee}`}
              </span>
            </div>

            <div className="flex justify-between text-zinc-400 print:text-zinc-700">
              <span>Payment Mode:</span>
              <span className="text-white font-medium capitalize print:text-black">
                {completedOrder.paymentMethod === 'cod'
                  ? (isDelivery ? 'Cash on Delivery (COD)' : 'Pay at Counter')
                  : 'Online Transfer (JazzCash/EasyPaisa/Bank)'}
              </span>
            </div>

            <div className="pt-3 border-t border-white/10 flex justify-between items-baseline text-base print:border-black">
              <span className="font-heading font-black text-white print:text-black">Grand Total:</span>
              <span className="font-heading font-black text-2xl text-brand-orange print:text-black">
                Rs. {completedOrder.grandTotal.toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        {/* Action Bottom Links */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 print:hidden">
          <Button
            to="/menu"
            variant="secondary"
            icon={ArrowLeft}
            onClick={() => {
              // Reset order state for new orders
              setCompletedOrder(null);
            }}
          >
            Order More Hot Bites
          </Button>

          <a
            href={`tel:${RESTAURANT_INFO.phone}`}
            className="text-xs text-zinc-400 hover:text-brand-orange transition-colors flex items-center gap-1.5"
          >
            <Phone className="w-4 h-4 text-brand-yellow" />
            <span>Need Help? Call Nazimabad Kitchen: {RESTAURANT_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>
    );
  }

  // ================= SCENARIO 2: EMPTY CART GUARD =================
  if (cartItems.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center space-y-6">
        <div className="w-20 h-20 rounded-3xl bg-brand-surface border border-white/10 mx-auto flex items-center justify-center text-zinc-500 shadow-ember">
          <ShoppingBag className="w-10 h-10 text-brand-orange" />
        </div>
        <div className="space-y-2">
          <h1 className="font-heading font-black text-2xl sm:text-3xl text-white">
            Cannot Proceed to Checkout
          </h1>
          <p className="text-sm text-zinc-400 max-w-md mx-auto">
            Your cart is currently empty. Please select your favorite Karachi dishes from our menu before placing an order.
          </p>
        </div>
        <Button to="/menu" size="lg" icon={ArrowRight} iconPosition="right">
          Browse Hot Bites Menu
        </Button>
      </div>
    );
  }

  // ================= SCENARIO 3: ACTIVE CHECKOUT FORM =================
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Back to Cart link */}
      <div>
        <Link
          to="/cart"
          className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-brand-orange transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Food Basket</span>
        </Link>
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-orange animate-ping" />
            <span className="text-xs font-heading font-bold uppercase tracking-wider text-brand-orange">
              Phase 3 Final Checkout
            </span>
          </div>
          <h1 className="font-heading font-black text-2xl sm:text-4xl text-white mt-1">
            Complete Your Karachi Order
          </h1>
          <p className="text-xs text-zinc-400 mt-0.5">
            Please enter your accurate contact and delivery address to ensure prompt arrival.
          </p>
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-emerald-400 text-xs font-semibold self-start sm:self-auto">
          <ShieldCheck className="w-4 h-4" />
          <span>Direct Kitchen Dispatch</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Checkout Form */}
        <div className="lg:col-span-7">
          <form onSubmit={handleSubmitOrder} noValidate className="space-y-6">
            {/* ORDER TYPE SELECTOR TOGGLE */}
            <div className="p-5 rounded-3xl bg-brand-surface/80 border border-white/10 space-y-3">
              <label className="block text-xs font-heading font-bold uppercase tracking-wider text-zinc-400">
                1. Select Delivery or Pickup:
              </label>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleOrderTypeChange('delivery')}
                  className={`
                    p-3.5 rounded-2xl border text-left transition-all flex items-center gap-3
                    ${orderType === 'delivery'
                      ? 'border-brand-orange bg-brand-orange/15 shadow-ember ring-1 ring-brand-orange text-white'
                      : 'border-white/10 bg-brand-dark/70 text-zinc-400 hover:text-white'
                    }
                  `}
                >
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                    orderType === 'delivery' ? 'bg-brand-orange text-white' : 'bg-white/5 text-zinc-400'
                  }`}>
                    <Truck className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-heading font-bold text-xs sm:text-sm text-white">
                      Home Delivery
                    </div>
                    <div className="text-[11px] text-zinc-400">
                      Karachi Wide (30–45 mins)
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleOrderTypeChange('pickup')}
                  className={`
                    p-3.5 rounded-2xl border text-left transition-all flex items-center gap-3
                    ${orderType === 'pickup'
                      ? 'border-brand-yellow bg-brand-yellow/15 shadow-yellow-glow ring-1 ring-brand-yellow text-white'
                      : 'border-white/10 bg-brand-dark/70 text-zinc-400 hover:text-white'
                    }
                  `}
                >
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                    orderType === 'pickup' ? 'bg-brand-yellow text-black' : 'bg-white/5 text-zinc-400'
                  }`}>
                    <Building className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-heading font-bold text-xs sm:text-sm text-white">
                      Self-Pickup
                    </div>
                    <div className="text-[11px] text-zinc-400">
                      Nazimabad #5 (Rs. 0 Fee)
                    </div>
                  </div>
                </button>
              </div>

              {orderType === 'pickup' && (
                <div className="p-3 rounded-xl bg-amber-950/40 border border-amber-500/30 text-xs text-amber-300 flex items-start gap-2.5 animate-fadeIn">
                  <MapPin className="w-4 h-4 text-brand-yellow shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block">Pickup Counter Location:</strong>
                    Plot 3-B, Commercial Area, Nazimabad No. 5, Karachi. Ready in approximately 20–25 minutes!
                  </div>
                </div>
              )}
            </div>

            {/* CUSTOMER INFORMATION BOX */}
            <div className="p-6 rounded-3xl bg-brand-surface/80 border border-white/10 space-y-4">
              <h2 className="font-heading font-bold text-base text-white flex items-center gap-2">
                <User className="w-4 h-4 text-brand-orange" />
                <span>2. Contact Details</span>
              </h2>

              <div className="space-y-4">
                {/* Full Name */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-zinc-300 flex items-center justify-between">
                    <span>Full Name *</span>
                    <span className="text-[11px] text-zinc-500">Letters and spaces only</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    onBlur={handleBlur}
                    placeholder="e.g. Asad Ali Khan"
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-brand-dark text-white text-xs border focus:outline-none transition-colors ${
                      errors.fullName && touched.fullName
                        ? 'border-red-500 focus:border-red-500 bg-red-950/20'
                        : 'border-brand-border focus:border-brand-orange'
                    }`}
                  />
                  {errors.fullName && touched.fullName && (
                    <p className="text-[11px] text-red-400 flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                {/* Mobile Phone & Alternate Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-zinc-300 flex items-center justify-between">
                      <span>Pakistani Mobile Number *</span>
                      <span className="text-[11px] text-zinc-500">11 digits</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      onBlur={handleBlur}
                      placeholder="0300-1234567"
                      className={`w-full px-3.5 py-2.5 rounded-xl bg-brand-dark text-white text-xs border focus:outline-none transition-colors ${
                        errors.phone && touched.phone
                          ? 'border-red-500 focus:border-red-500 bg-red-950/20'
                          : 'border-brand-border focus:border-brand-orange'
                      }`}
                    />
                    {errors.phone && touched.phone && (
                      <p className="text-[11px] text-red-400 flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-zinc-300 flex items-center justify-between">
                      <span>Alternate Phone (Optional)</span>
                      <span className="text-[11px] text-zinc-500">For backup</span>
                    </label>
                    <input
                      type="tel"
                      name="alternatePhone"
                      value={formData.alternatePhone}
                      onChange={handleInputChange}
                      onBlur={handleBlur}
                      placeholder="0321-9876543"
                      className={`w-full px-3.5 py-2.5 rounded-xl bg-brand-dark text-white text-xs border focus:outline-none transition-colors ${
                        errors.alternatePhone && touched.alternatePhone
                          ? 'border-red-500 focus:border-red-500 bg-red-950/20'
                          : 'border-brand-border focus:border-brand-orange'
                      }`}
                    />
                    {errors.alternatePhone && touched.alternatePhone && (
                      <p className="text-[11px] text-red-400 flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.alternatePhone}</span>
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* DELIVERY ADDRESS BOX (Only shown if Home Delivery) */}
            {orderType === 'delivery' && (
              <div className="p-6 rounded-3xl bg-brand-surface/80 border border-white/10 space-y-4 animate-fadeIn">
                <h2 className="font-heading font-bold text-base text-white flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-brand-orange" />
                  <span>3. Karachi Delivery Address</span>
                </h2>

                <div className="space-y-4">
                  {/* Sector / Area Dropdown */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-zinc-300">
                      Karachi Sector / Area *
                    </label>
                    <select
                      name="sector"
                      value={formData.sector}
                      onChange={handleInputChange}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-brand-dark text-white text-xs border border-brand-border focus:outline-none focus:border-brand-orange"
                    >
                      {KARACHI_AREAS.map((area) => (
                        <option key={area} value={area}>
                          {area}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Complete Street Address */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-zinc-300 flex items-center justify-between">
                      <span>Complete Street Address & Landmark *</span>
                      <span className="text-[11px] text-zinc-500">Min 12 characters</span>
                    </label>
                    <textarea
                      rows="2"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      onBlur={handleBlur}
                      placeholder="e.g. House # 14-B, Street 3, near Lasbella Chowk, Nazimabad No. 5"
                      className={`w-full px-3.5 py-2.5 rounded-xl bg-brand-dark text-white text-xs border focus:outline-none transition-colors ${
                        errors.address && touched.address
                          ? 'border-red-500 focus:border-red-500 bg-red-950/20'
                          : 'border-brand-border focus:border-brand-orange'
                      }`}
                    />
                    {errors.address && touched.address && (
                      <p className="text-[11px] text-red-400 flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.address}</span>
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* SPECIAL RIDER / KITCHEN INSTRUCTIONS */}
            <div className="p-6 rounded-3xl bg-brand-surface/80 border border-white/10 space-y-2">
              <label className="block text-xs font-heading font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-brand-yellow" />
                <span>Special Instructions for Rider / Kitchen (Optional)</span>
              </label>
              <input
                type="text"
                name="instructions"
                value={formData.instructions}
                onChange={handleInputChange}
                placeholder="e.g. Ring bell twice, deliver to 2nd floor, call upon arrival..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-brand-dark text-white text-xs border border-brand-border focus:outline-none focus:border-brand-orange"
              />
            </div>

            {/* PAYMENT METHOD SELECTOR */}
            <div className="p-6 rounded-3xl bg-brand-surface/80 border border-white/10 space-y-4">
              <h2 className="font-heading font-bold text-base text-white flex items-center gap-2">
                <Banknote className="w-4 h-4 text-emerald-400" />
                <span>{orderType === 'delivery' ? '4.' : '3.'} Payment Method</span>
              </h2>

              <div className="space-y-3">
                {/* Cash on Delivery */}
                <label className={`p-4 rounded-2xl border transition-all flex items-center justify-between cursor-pointer ${
                  formData.paymentMethod === 'cod'
                    ? 'border-brand-orange bg-brand-orange/10 shadow-ember ring-1 ring-brand-orange'
                    : 'border-white/10 bg-brand-dark/60'
                }`}>
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cod"
                      checked={formData.paymentMethod === 'cod'}
                      onChange={handleInputChange}
                      className="accent-brand-orange w-4 h-4"
                    />
                    <div>
                      <span className="font-heading font-bold text-sm text-white block">
                        {orderType === 'delivery' ? 'Cash on Delivery (COD)' : 'Pay Cash at Pickup Counter'}
                      </span>
                      <span className="text-xs text-zinc-400">
                        {orderType === 'delivery'
                          ? 'Pay physical cash to the rider at your Karachi doorstep'
                          : 'Pay in cash when collecting your order at Nazimabad No. 5'}
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-brand-orange hidden sm:inline">
                    Popular
                  </span>
                </label>

                {/* Online Transfer */}
                <label className={`p-4 rounded-2xl border transition-all flex items-start justify-between cursor-pointer ${
                  formData.paymentMethod === 'online'
                    ? 'border-emerald-500 bg-emerald-950/20 shadow-md ring-1 ring-emerald-500'
                    : 'border-white/10 bg-brand-dark/60'
                }`}>
                  <div className="flex items-start gap-3">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="online"
                      checked={formData.paymentMethod === 'online'}
                      onChange={handleInputChange}
                      className="accent-emerald-500 w-4 h-4 mt-1"
                    />
                    <div className="space-y-1">
                      <span className="font-heading font-bold text-sm text-white block">
                        Online Transfer (EasyPaisa / JazzCash / Meezan Bank)
                      </span>
                      <span className="text-xs text-zinc-400 block">
                        Transfer amount directly and share payment screenshot on WhatsApp.
                      </span>

                      {/* Online Bank Details Expandable Card */}
                      {formData.paymentMethod === 'online' && (
                        <div className="mt-3 p-3.5 rounded-xl bg-black/60 border border-white/10 text-xs space-y-1.5 text-zinc-300 animate-fadeIn">
                          <div className="text-emerald-400 font-bold uppercase text-[10px] tracking-wider">
                            Official Hot Bites Accounts:
                          </div>
                          <div className="flex justify-between">
                            <span className="text-zinc-400">JazzCash / EasyPaisa:</span>
                            <strong className="text-white font-mono">0309-2792622</strong>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-zinc-400">Account Title:</span>
                            <strong className="text-white">Hot Bites Karachi</strong>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-zinc-400">Meezan Bank IBAN:</span>
                            <strong className="text-white font-mono text-[11px]">PK36MEZN0001234567890101</strong>
                          </div>
                          <p className="text-[11px] text-amber-300/90 pt-1 border-t border-white/5">
                            * After placing order, send screenshot on WhatsApp ({RESTAURANT_INFO.phoneDisplay}) for instant verification.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </label>
              </div>
            </div>

            {/* SUBMIT BUTTON */}
            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              disabled={isSubmitting}
              className="py-4 text-base font-bold shadow-ember-lg"
            >
              {isSubmitting
                ? 'Validating & Placing Order...'
                : `Place Order • Rs. ${grandTotal.toLocaleString()}`
              }
            </Button>
          </form>
        </div>

        {/* Right Column: Sticky Itemized Order Summary */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-3xl bg-brand-surface/90 border border-white/10 space-y-5 sticky top-28 shadow-xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="font-heading font-bold text-base text-white">
                Itemized Order Summary
              </h3>
              <span className="text-xs text-zinc-400">
                {cartItems.reduce((acc, i) => acc + i.quantity, 0)} items
              </span>
            </div>

            {/* Scrollable list of items */}
            <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
              {cartItems.map((ci) => (
                <div
                  key={ci.cartItemId}
                  className="flex items-start justify-between gap-3 text-xs p-2 rounded-xl bg-brand-dark/50 border border-white/5"
                >
                  <div className="space-y-0.5 min-w-0">
                    <div className="font-bold text-white truncate">
                      {ci.quantity}x {ci.item.name}
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-zinc-400">
                      {ci.selectedVariant && (
                        <span className="text-zinc-300 font-medium">
                          {ci.selectedVariant.label}
                        </span>
                      )}
                      {ci.customSpice && ci.customSpice !== 'None' && (
                        <span className="text-brand-orange">
                          🔥 {ci.customSpice}
                        </span>
                      )}
                    </div>

                    {ci.selectedAddOns?.length > 0 && (
                      <div className="text-[10px] text-zinc-400">
                        +{ci.selectedAddOns.map((a) => a.label).join(', ')}
                      </div>
                    )}

                    {ci.specialInstructions && (
                      <div className="text-[10px] text-amber-300 italic truncate">
                        "{ci.specialInstructions}"
                      </div>
                    )}
                  </div>

                  <div className="text-right shrink-0">
                    <span className="font-heading font-bold text-sm text-white">
                      Rs. {(ci.unitPrice * ci.quantity).toLocaleString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Pricing Breakdown */}
            <div className="space-y-2.5 text-xs pt-3 border-t border-white/10">
              <div className="flex justify-between text-zinc-400">
                <span>Items Subtotal</span>
                <span className="text-white font-medium">Rs. {subtotal.toLocaleString()}</span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between text-emerald-400 font-semibold">
                  <span>Voucher Discount ({promoCode?.code}):</span>
                  <span>-Rs. {discount.toLocaleString()}</span>
                </div>
              )}

              <div className="flex justify-between text-zinc-400">
                <span>
                  {orderType === 'delivery' ? 'Karachi Delivery Fee' : 'Self-Pickup'}
                </span>
                <span className="text-white font-medium">
                  {deliveryFee === 0 ? (
                    <span className="text-emerald-400 font-bold">
                      FREE {orderType === 'pickup' ? '(Pickup)' : promoCode?.code === 'NAZIMABAD' ? '(Voucher)' : '(> Rs. 2,000)'}
                    </span>
                  ) : (
                    `Rs. ${deliveryFee}`
                  )}
                </span>
              </div>

              <div className="pt-3 border-t border-white/10 flex justify-between items-baseline font-bold text-sm text-white">
                <div>
                  <span className="block font-heading font-bold text-base">Grand Total:</span>
                  <span className="text-[10px] text-zinc-500 font-normal">
                    {orderType === 'delivery' ? 'Est: 35–45 mins' : 'Ready in 20–25 mins'}
                  </span>
                </div>
                <span className="text-brand-orange text-2xl font-heading font-black">
                  Rs. {grandTotal.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Trust and Safety Banner */}
            <div className="p-3 rounded-2xl bg-brand-dark/70 border border-white/5 space-y-1 text-center text-[11px] text-zinc-400">
              <div className="flex items-center justify-center gap-1.5 text-emerald-400 font-semibold">
                <ShieldCheck className="w-4 h-4" />
                <span>Hot Bites Authentic Karachi Kitchen</span>
              </div>
              <p>100% Fresh Halal Prime Cuts • Direct Kitchen Helpline: {RESTAURANT_INFO.phoneDisplay}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
