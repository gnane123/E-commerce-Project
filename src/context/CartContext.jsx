import { createContext, useState, useEffect } from "react";
import { toast } from "react-toastify";

export const CartContext = createContext();

function CartProvider({ children }) {

  // ✅ LOAD CART SAFELY FROM LOCAL STORAGE
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem("cart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      return [];
    }
  });

  // ✅ SAVE CART TO LOCAL STORAGE
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // =========================
  // 🛒 ADD TO CART
  // =========================
  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingProduct = prevCart.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        toast.success("Quantity increased 🛒");

        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      toast.success("Added to cart 🛒");

      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  // =========================
  // ➕ INCREASE QUANTITY
  // =========================
  const increaseQty = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // =========================
  // ➖ DECREASE QUANTITY
  // =========================
  const decreaseQty = (id) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // =========================
  // ❌ REMOVE ITEM
  // =========================
  const removeFromCart = (id) => {
    setCart((prevCart) =>
      prevCart.filter((item) => item.id !== id)
    );

    toast.error("Item removed ❌");
  };

  // =========================
  // 💰 TOTAL PRICE
  // =========================
  const getTotalPrice = () => {
    return cart.reduce(
      (total, item) =>
        total + item.price * item.quantity,
      0
    );
  };

  // =========================
  // 🧹 CLEAR CART (ORDER SUCCESS)
  // =========================
  const clearCart = () => {
    setCart([]);
    localStorage.removeItem("cart");
    toast.info("Order placed successfully 🎉");
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        increaseQty,
        decreaseQty,
        removeFromCart,
        getTotalPrice,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export default CartProvider;