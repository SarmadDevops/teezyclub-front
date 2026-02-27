// import { createContext, useContext, useState, useEffect } from "react";

// const CartContext = createContext();

// export const CartProvider = ({ children }) => {
//   // LocalStorage se data uthana
//   const [cart, setCart] = useState(() => {
//     const savedCart = localStorage.getItem("teezy_cart");
//     return savedCart ? JSON.parse(savedCart) : [];
//   });
//   const [isBagOpen, setIsBagOpen] = useState(false);

//   // Jab bhi cart change ho, localStorage update karo
//   useEffect(() => {
//     localStorage.setItem("teezy_cart", JSON.stringify(cart));
//   }, [cart]);

//   const addToCart = (product, size) => {
//     setCart((prev) => {
//       // Check if item with same ID and Size exists
//       const existingItem = prev.find(item => item.id === product.id && item.selectedSize === size);
//       if (existingItem) {
//         return prev.map(item => 
//           (item.id === product.id && item.selectedSize === size) 
//           ? { ...item, quantity: (item.quantity || 1) + 1 } 
//           : item
//         );
//       }
//       return [...prev, { ...product, selectedSize: size, cartId: Date.now(), quantity: 1 }];
//     });
//     setIsBagOpen(true); // Auto open sidebar
//   };

//   const removeFromCart = (cartId) => {
//     setCart((prev) => prev.filter((item) => item.cartId !== cartId));
//   };

//   const clearCart = () => {
//     setCart([]);
//   };

//   // Backup current cart to sessionStorage and clear it (used when navigating to checkout)
//   const backupCart = () => {
//     try {
//       sessionStorage.setItem("teezy_cart_backup", JSON.stringify(cart));
//       setCart([]);
//     } catch (e) {
//       console.error("Failed to backup cart", e);
//     }
//   };

//   // Restore cart from backup (if any) and remove the backup
//   const restoreCartFromBackup = () => {
//     try {
//       const saved = sessionStorage.getItem("teezy_cart_backup");
//       if (saved) {
//         setCart(JSON.parse(saved));
//         sessionStorage.removeItem("teezy_cart_backup");
//       }
//     } catch (e) {
//       console.error("Failed to restore cart backup", e);
//     }
//   };

//   // Remove any backup without restoring (used when order is finalized)
//   const clearCartBackup = () => {
//     try {
//       sessionStorage.removeItem("teezy_cart_backup");
//     } catch (e) {
//       console.error("Failed to clear cart backup", e);
//     }
//   };

//   // Listen for browser back/forward (popstate) and restore backup if present
//   useEffect(() => {
//     const handler = () => {
//       try {
//         const saved = sessionStorage.getItem("teezy_cart_backup");
//         if (saved && window.location.pathname !== "/information") {
//           setCart(JSON.parse(saved));
//           sessionStorage.removeItem("teezy_cart_backup");
//         }
//       } catch (e) {
//         console.error("Failed to restore cart on popstate", e);
//       }
//     };

//     window.addEventListener("popstate", handler);

//     // also try restore on mount if not on /information
//     handler();

//     return () => window.removeEventListener("popstate", handler);
//   }, []);

//   return (
//     <CartContext.Provider value={{ cart, addToCart, isBagOpen, setIsBagOpen, removeFromCart, clearCart, backupCart, restoreCartFromBackup, clearCartBackup }}>
//       {children}
//     </CartContext.Provider>
//   );
// };

// export const useCart = () => useContext(CartContext);

import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("teezy_cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });
  const [isBagOpen, setIsBagOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("teezy_cart", JSON.stringify(cart));
  }, [cart]);

  // ✅ FIXED: size + color dono se unique item check, quantity bhi support
  const addToCart = (product, size, quantity = 1) => {
    setCart((prev) => {
      const existingItem = prev.find(
        (item) =>
          item._id === product._id &&
          item.selectedSize === size &&
          item.color === product.color  // ✅ color bhi check karo
      );

      if (existingItem) {
        // ✅ Sirf tab merge karo jab same product, same size, same color ho
        return prev.map((item) =>
          item._id === product._id &&
          item.selectedSize === size &&
          item.color === product.color
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      // ✅ Naya unique item add karo
      return [
        ...prev,
        {
          ...product,
          selectedSize: size,
          quantity: quantity,
          cartId: `${product._id}-${size}-${product.color}-${Date.now()}`,
        },
      ];
    });
    setIsBagOpen(true);
  };

  // ✅ Quantity update
  const updateQuantity = (cartId, newQuantity) => {
    setCart((prev) =>
      prev.map((item) =>
        item.cartId === cartId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeFromCart = (cartId) => {
    setCart((prev) => prev.filter((item) => item.cartId !== cartId));
  };

  const clearCart = () => setCart([]);

  const backupCart = () => {
    try {
      sessionStorage.setItem("teezy_cart_backup", JSON.stringify(cart));
      setCart([]);
    } catch (e) {
      console.error("Failed to backup cart", e);
    }
  };

  const restoreCartFromBackup = () => {
    try {
      const saved = sessionStorage.getItem("teezy_cart_backup");
      if (saved) {
        setCart(JSON.parse(saved));
        sessionStorage.removeItem("teezy_cart_backup");
      }
    } catch (e) {
      console.error("Failed to restore cart backup", e);
    }
  };

  const clearCartBackup = () => {
    try {
      sessionStorage.removeItem("teezy_cart_backup");
    } catch (e) {
      console.error("Failed to clear cart backup", e);
    }
  };

  useEffect(() => {
    const handler = () => {
      try {
        const saved = sessionStorage.getItem("teezy_cart_backup");
        if (saved && window.location.pathname !== "/information") {
          setCart(JSON.parse(saved));
          sessionStorage.removeItem("teezy_cart_backup");
        }
      } catch (e) {
        console.error("Failed to restore cart on popstate", e);
      }
    };

    window.addEventListener("popstate", handler);
    handler();
    return () => window.removeEventListener("popstate", handler);
  }, []);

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
        backupCart,
        restoreCartFromBackup,
        clearCartBackup,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);