import React, { createContext, useContext, useState, useEffect } from 'react';
import Toast from '../components/ui/Toast';
import {
  safeGetStorage,
  safeSetStorage,
  safeGetSession,
  safeSetSession,
  sanitizeInstructions,
  sanitizePromoCode
} from '../utils/sanitize';

const CartContext = createContext();

const CART_STORAGE_KEY = 'hotbites_cart_items';
const PROMO_STORAGE_KEY = 'hotbites_active_promo';
const LAST_ORDER_STORAGE_KEY = 'hotbites_last_order';

export const FREE_DELIVERY_THRESHOLD = 2000;
export const STANDARD_DELIVERY_FEE = 150;

export const VALID_PROMO_CODES = {
  HOTBITES10: {
    code: 'HOTBITES10',
    type: 'percentage',
    value: 10,
    description: '10% off subtotal on your spicy feast',
  },
  NAZIMABAD: {
    code: 'NAZIMABAD',
    type: 'free_delivery',
    value: 150,
    description: 'Free Delivery anywhere in Karachi',
  },
  SPICY50: {
    code: 'SPICY50',
    type: 'flat',
    value: 50,
    minOrder: 500,
    description: 'Flat Rs. 50 off on orders above Rs. 500',
  },
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    return safeGetStorage(CART_STORAGE_KEY, [], (data) => Array.isArray(data));
  });

  const [promoCode, setPromoCode] = useState(() => {
    return safeGetStorage(PROMO_STORAGE_KEY, null, (data) => data && typeof data.code === 'string');
  });

  const [lastOrder, setLastOrderState] = useState(() => {
    return safeGetSession(LAST_ORDER_STORAGE_KEY, null, (data) => data && typeof data.orderId === 'string');
  });

  const [toast, setToast] = useState({ show: false });

  useEffect(() => {
    safeSetStorage(CART_STORAGE_KEY, cartItems);
  }, [cartItems]);

  useEffect(() => {
    if (promoCode) {
      safeSetStorage(PROMO_STORAGE_KEY, promoCode);
    } else {
      try {
        localStorage.removeItem(PROMO_STORAGE_KEY);
      } catch (e) {}
    }
  }, [promoCode]);

  const showToast = (toastData) => {
    setToast({
      show: true,
      ...toastData,
    });
  };

  const hideToast = () => {
    setToast({ show: false });
  };

  const addToCart = (
    item,
    quantity = 1,
    selectedVariant = null,
    selectedAddOns = [],
    customSpice = null,
    specialInstructions = ''
  ) => {
    const sanitizedInstructions = sanitizeInstructions(specialInstructions, 120);
    const variantId = selectedVariant ? selectedVariant.id : 'default';
    const spiceKey = customSpice || item.spiceLevel || 'default';
    const addOnsKey = (selectedAddOns || []).map((a) => a.id).sort().join('-');
    const instructionsClean = sanitizedInstructions.toLowerCase().slice(0, 30);
    const cartItemId = `${item.id}-${variantId}-${spiceKey}-${addOnsKey}${instructionsClean ? '-' + encodeURIComponent(instructionsClean) : ''}`;

    const variantPrice = selectedVariant ? (selectedVariant.priceOffset || 0) : 0;
    const addOnsTotal = (selectedAddOns || []).reduce((sum, addOn) => sum + (addOn.price || 0), 0);
    const unitPrice = item.price + variantPrice + addOnsTotal;

    setCartItems((prev) => {
      const existingIndex = prev.findIndex((i) => i.cartItemId === cartItemId);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }

      return [
        ...prev,
        {
          cartItemId,
          item,
          quantity,
          selectedVariant,
          selectedAddOns,
          customSpice: customSpice || item.spiceLevel,
          specialInstructions: sanitizedInstructions,
          unitPrice,
          addedAt: new Date().toISOString(),
        },
      ];
    });

    showToast({
      item,
      quantity,
      selectedVariant,
      selectedAddOns,
      customSpice: customSpice || item.spiceLevel,
      specialInstructions: sanitizedInstructions,
      unitPrice,
    });
  };

  const removeFromCart = (cartItemId) => {
    setCartItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const updateQuantity = (cartItemId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.cartItemId === cartItemId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, cartItem) => {
      return total + cartItem.unitPrice * cartItem.quantity;
    }, 0);
  };

  const getCartCount = () => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  };

  const applyPromoCode = (inputCode) => {
    const cleanCode = sanitizePromoCode(inputCode, 20);
    if (!cleanCode) {
      return { success: false, message: 'Please enter a valid voucher code.' };
    }

    const matchedPromo = VALID_PROMO_CODES[cleanCode];
    if (!matchedPromo) {
      return { success: false, message: `Code "${cleanCode}" is invalid or expired.` };
    }

    const subtotal = getCartTotal();
    if (matchedPromo.minOrder && subtotal < matchedPromo.minOrder) {
      return {
        success: false,
        message: `Code "${cleanCode}" requires a minimum order of Rs. ${matchedPromo.minOrder}.`,
      };
    }

    setPromoCode(matchedPromo);
    return {
      success: true,
      message: `Promo code "${cleanCode}" applied! ${matchedPromo.description}`,
    };
  };

  const removePromoCode = () => {
    setPromoCode(null);
  };

  const calculateDiscount = (subtotal = getCartTotal()) => {
    if (!promoCode) return 0;
    if (promoCode.type === 'percentage') {
      return Math.round(subtotal * (promoCode.value / 100));
    }
    if (promoCode.type === 'flat') {
      return Math.min(promoCode.value, subtotal);
    }
    return 0;
  };

  const calculateDeliveryFee = (subtotal = getCartTotal(), orderType = 'delivery') => {
    if (orderType === 'pickup') return 0;
    if (subtotal === 0) return 0;
    if (promoCode?.code === 'NAZIMABAD') return 0;
    if (subtotal >= FREE_DELIVERY_THRESHOLD) return 0;
    return STANDARD_DELIVERY_FEE;
  };

  const calculateGrandTotal = (subtotal = getCartTotal(), orderType = 'delivery') => {
    const discount = calculateDiscount(subtotal);
    const deliveryFee = calculateDeliveryFee(subtotal, orderType);
    return Math.max(0, subtotal - discount) + deliveryFee;
  };

  const setLastOrder = (orderData) => {
    setLastOrderState(orderData);
    safeSetSession(LAST_ORDER_STORAGE_KEY, orderData);
  };

  const clearLastOrder = () => {
    setLastOrderState(null);
    try {
      sessionStorage.removeItem(LAST_ORDER_STORAGE_KEY);
    } catch (e) {}
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartTotal,
        getCartSubtotal: getCartTotal,
        subtotal: getCartTotal(),
        getCartCount,
        promoCode,
        applyPromoCode,
        removePromoCode,
        calculateDiscount,
        calculateDeliveryFee,
        calculateGrandTotal,
        lastOrder,
        setLastOrder,
        clearLastOrder,
        toast,
        showToast,
        hideToast,
      }}
    >
      {children}
      <Toast toast={toast} onClose={hideToast} />
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export default CartContext;
