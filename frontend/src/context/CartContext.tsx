import { createContext, useContext, useState, type ReactNode } from "react";
import type { CartItem } from "../types/CartItem";

interface CartContextType {
    cart: CartItem[];
    addToCart: (item: CartItem) => void;
    removeFromCart: (bookID: string) => void;
    clearCart: () => void;

}

const CartContext = createContext<CartContextType | undefined>(undefined)

export const CartProvider = ({children}: {children: ReactNode}) => {
    const [cart, setCart] = useState<CartItem[]>([]);

    const addToCart = (item: CartItem) => {
    setCart((prevCart) => {
        const existingItem = prevCart.find((c) => c.bookID === item.bookID);

        if (existingItem) {
            // Book already in cart - increment quantity and update subtotal
            return prevCart.map((c) =>
                c.bookID === item.bookID
                    ? {
                        ...c,
                        quantity: c.quantity + 1,
                        subtotal: (c.quantity + 1) * c.price  // accurate subtotal
                      }
                    : c
            );
        } else {
            // New book - add to cart
            return [...prevCart, item];
        }
    });
};

    const removeFromCart = (bookID: string) => {
        setCart((prevCart) => prevCart.filter((c) => c.bookID !== bookID));
    };

    const clearCart = () => {
        setCart(() => []);
    };

    return (
        <CartContext.Provider value={{cart, addToCart, removeFromCart, clearCart}}>
            {children}
        </CartContext.Provider>
    );
}

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error("Use cart must be used within a CartProvider");
    }
    return context;
}