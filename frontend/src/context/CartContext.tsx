import { createContext, useContext, useState, type ReactNode } from "react";
import type { CartItem } from "../types/CartItem";

interface CartContextType {
    cart: CartItem[];
    addToCart: (item: CartItem) => void;
    removeFromCart: (bookId: number) => void;
    clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
    const [cart, setCart] = useState<CartItem[]>([]);

    const addToCart = (item: CartItem) => {
    setCart((prevCart) => {
        const existingItem = prevCart.find((c) => c.bookID === item.bookID);
        
        if (existingItem) {
            // Merge: increase quantity and recalculate subtotal
            return prevCart.map((c) =>
                c.bookID === item.bookID 
                    ? { ...c, quantity: c.quantity + item.quantity, subtotal: (c.quantity + item.quantity) * c.price } 
                    : c
            );
        } else {
            // New item: add to cart
            return [...prevCart, item];
        }
    });
};

    const removeFromCart = (bookID: number) => {
        console.log("removeFromCart called with:", bookID, "Type:", typeof bookID);
    console.log("Current cart before filter:", cart);
        setCart((prevCart) => { const filtered = prevCart.filter((item) => item.bookID !== bookID); console.log("Filtered cart:", filtered); return filtered; });
    };

    const clearCart = () => {
        setCart([]);
    };

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return context;
};

export default CartContext;