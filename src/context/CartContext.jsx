import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("teezy_cart");
    return saved ? JSON.parse(saved) : [];
  });

  const [isBagOpen, setIsBagOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("teezy_cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product, size, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find(
        (item) =>
          item._id === product._id &&
          item.selectedSize === size &&
          item.color === product.color
      );

      if (existing) {
        return prev.map((item) =>
          item._id === product._id &&
          item.selectedSize === size &&
          item.color === product.color
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [
        ...prev,
        {
          ...product,
          selectedSize: size,
          quantity,
          cartId: `${product._id}-${size}-${product.color}-${Date.now()}`,
        },
      ];
    });

    setIsBagOpen(true);
  };

  const updateQuantity = (cartId, newQty) => {
    setCart((prev) =>
      prev.map((item) =>
        item.cartId === cartId ? { ...item, quantity: newQty } : item
      )
    );
  };

  const removeFromCart = (cartId) => {
    setCart((prev) => prev.filter((item) => item.cartId !== cartId));
  };

  // ✅ Updated clearCart function
  const clearCart = () => {
    setCart([]);
    localStorage.removeItem("teezy_cart");
    localStorage.removeItem("teezy_cart_backup");
  };

  const clearCartBackup = () => localStorage.removeItem("teezy_cart_backup");

  const restoreCartFromBackup = () => {
    const backup = localStorage.getItem("teezy_cart_backup");
    if (backup) setCart(JSON.parse(backup));
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        isBagOpen,
        setIsBagOpen,
        removeFromCart,
        clearCart,
        updateQuantity,
        clearCartBackup,
        restoreCartFromBackup,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);