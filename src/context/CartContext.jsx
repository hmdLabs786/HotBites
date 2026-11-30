import React, { createContext, useContext, useState, useEffect } from 'react';
import Toast from '../components/ui/Toast';

const CartContext = createContext();

const CART_STORAGE_KEY = 'hotbites_cart_items';

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.warn("Could not load cart from localStorage", e);
      return [];
    }
  });

  // Global Toast state
  const [toast, setToast] = useState({ show: false });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch (e) {
      console.warn("Could not save cart to localStorage", e);
    }
  }, [cartItems]);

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
