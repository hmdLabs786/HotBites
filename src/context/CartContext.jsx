import React, { createContext, useContext, useState, useEffect } from 'react';
import Toast from '../components/ui/Toast';

const CartContext = createContext();

const CART_STORAGE_KEY = 'hotbites_cart_items';
const PROMO_STORAGE_KEY = 'hotbites_active_promo';
const LAST_ORDER_STORAGE_KEY = 'hotbites_last_order';

export const FREE_DELIVERY_THRESHOLD = 2000;
export const STANDARD_DELIVERY_FEE = 150;

// Valid Promo Codes in Hot Bites system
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
  // Cart Items State
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.warn("Could not load cart from localStorage", e);
      return [];
    }
  });

  // Active Promo Code State
  const [promoCode, setPromoCode] = useState(() => {
    try {
      const saved = localStorage.getItem(PROMO_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });

  // Last Placed Order State (for persistent receipt viewing across refreshes)
  const [lastOrder, setLastOrderState] = useState(() => {
    try {
      const saved = sessionStorage.getItem(LAST_ORDER_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });

  // Global Toast state
  const [toast, setToast] = useState({ show: false });

  // Sync cart items to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch (e) {
      console.warn("Could not save cart to localStorage", e);
    }
  }, [cartItems]);

  // Sync promo code to localStorage
  useEffect(() => {
    try {
      if (promoCode) {
        localStorage.setItem(PROMO_STORAGE_KEY, JSON.stringify(promoCode));
      } else {
        localStorage.removeItem(PROMO_STORAGE_KEY);
      }
    } catch (e) {
      console.warn("Could not sync promo to localStorage", e);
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

  /**
   * Adds an item to the cart with distinct customizations (variant, spice, add-ons, instructions).
   */
  const addToCart = (
    item,
    quantity = 1,
    selectedVariant = null,
    selectedAddOns = [],
    customSpice = null,
    specialInstructions = ''
  ) => {
    const variantId = selectedVariant ? selectedVariant.id : 'default';
    const spiceKey = customSpice || item.spiceLevel || 'default';
    const addOnsKey = (selectedAddOns || []).map((a) => a.id).sort().join('-');
    const instructionsClean = (specialInstructions || '').trim().toLowerCase().slice(0, 30);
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
          specialInstructions: (specialInstructions || '').trim(),
          unitPrice,
          addedAt: new Date().toISOString(),
        },
      ];
    });

    // Trigger visual toast confirmation
    showToast({
      item,
      quantity,
      selectedVariant,
      selectedAddOns,
      customSpice: customSpice || item.spiceLevel,
      specialInstructions: (specialInstructions || '').trim(),
      unitPrice,
    });
  };

  /**
   * Removes an item from cart by cartItemId
   */
  const removeFromCart = (cartItemId) => {
    setCartItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  /**
   * Updates the quantity of a specific cart item
   */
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

  /**
   * Empties the cart
   */
  const clearCart = () => {
    setCartItems([]);
  };

  /**
   * Calculates subtotal of items in PKR
   */
  const getCartTotal = () => {
    return cartItems.reduce((total, cartItem) => {
      return total + cartItem.unitPrice * cartItem.quantity;
    }, 0);
  };

  /**
   * Total quantity of items in cart
   */
  const getCartCount = () => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  };

  /**
   * Promo Code Management
   */
  const applyPromoCode = (inputCode) => {
    const cleanCode = (inputCode || '').trim().toUpperCase();
    if (!cleanCode) {
      return { success: false, message: 'Please enter a voucher code.' };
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

  /**
   * Calculates Discount based on current subtotal and promo
   */
  const calculateDiscount = (subtotal = getCartTotal()) => {
    if (!promoCode) return 0;
    if (promoCode.type === 'percentage') {
      return Math.round(subtotal * (promoCode.value / 100));
    }
    if (promoCode.type === 'flat') {
      return Math.min(promoCode.value, subtotal);
    }
    return 0; // free_delivery modifies delivery fee, not subtotal discount
  };

  /**
   * Calculates Delivery Fee based on subtotal, orderType, and promo
   */
  const calculateDeliveryFee = (subtotal = getCartTotal(), orderType = 'delivery') => {
    if (orderType === 'pickup') return 0;
    if (subtotal === 0) return 0;
    if (promoCode?.code === 'NAZIMABAD') return 0;
    if (subtotal >= FREE_DELIVERY_THRESHOLD) return 0;
    return STANDARD_DELIVERY_FEE;
  };

  /**
   * Calculates Grand Total
   */
  const calculateGrandTotal = (subtotal = getCartTotal(), orderType = 'delivery') => {
    const discount = calculateDiscount(subtotal);
    const deliveryFee = calculateDeliveryFee(subtotal, orderType);
    return Math.max(0, subtotal - discount) + deliveryFee;
  };

  /**
   * Last Order Persistence
   */
  const setLastOrder = (orderData) => {
    setLastOrderState(orderData);
    try {
      sessionStorage.setItem(LAST_ORDER_STORAGE_KEY, JSON.stringify(orderData));
    } catch (e) {
      console.warn("Could not save last order to sessionStorage", e);
    }
  };

  const clearLastOrder = () => {
    setLastOrderState(null);
    try {
      sessionStorage.removeItem(LAST_ORDER_STORAGE_KEY);
    } catch (e) {
      console.warn("Could not clear last order from sessionStorage", e);
    }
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
