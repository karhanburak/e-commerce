import React, { createContext, useEffect, useState, useContext, useCallback } from "react";
import { ReactNode } from "react";

// Define the structure of a cart item
interface CartItem {
  _id: number; // Unique identifier for the item
  name: string; // Name of the item
  price: number; // Price of the item
  quantity?: number; // Optional quantity (defaults to 1 if not provided)
}

// Define the shape of the CartContext
interface CartContextType {
  cartItems: CartItem[];
  setCartItems: React.Dispatch<React.SetStateAction<CartItem[]>>;
  addToCart: (cartItem: CartItem) => void;
  removeFromCart: (itemId: number) => void;
}

// Create the CartContext with default values
export const CartContext = createContext<CartContextType>({
  cartItems: [],
  setCartItems: () => {},
  addToCart: () => {},
  removeFromCart: () => {},
});

// Props for the CartProvider component
interface CartProviderProps {
  children: ReactNode;
}

// CartProvider component to manage cart state and provide it to the application
export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
  // Initialize cartItems state from localStorage or an empty array
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const storedCartItems = localStorage.getItem("cartItems");
    return storedCartItems ? JSON.parse(storedCartItems) : [];
  });

  // Update localStorage whenever cartItems changes
  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  // Add an item to the cart
  const addToCart = useCallback((cartItem: CartItem) => {
    setCartItems((prevCart) => {
      const existingItem = prevCart.find((item) => item._id === cartItem._id);

      if (existingItem) {
        // If the item already exists, update its quantity
        return prevCart.map((item) =>
          item._id === cartItem._id
            ? { ...item, quantity: (item.quantity || 1) + 1 }
            : item
        );
      } else {
        // If the item is new, add it to the cart with a default quantity of 1
        return [...prevCart, { ...cartItem, quantity: cartItem.quantity || 1 }];
      }
    });
  }, []);

  // Remove an item from the cart by its ID
  const removeFromCart = useCallback((itemId: number) => {
    setCartItems((prevCart) => prevCart.filter((item) => item._id !== itemId));
  }, []);

  // Provide the cart state and functions to the context
  return (
    <CartContext.Provider
      value={{
        cartItems,
        setCartItems,
        addToCart,
        removeFromCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// Custom hook to consume the CartContext
export const useCartProvider = () => {
  return useContext(CartContext);
};