import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    // Load from local storage on initial render
    const [cartItems, setCartItems] = useState(() => {
        try {
            const storedCart = localStorage.getItem('cartItems');
            return storedCart ? JSON.parse(storedCart) : [];
        } catch (error) {
            console.error("Failed to load cart from local storage", error);
            return [];
        }
    });

    // Save to local storage whenever cart changes
    useEffect(() => {
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
    }, [cartItems]);

    // Add item to cart
    const addToCart = (product, quantity = 1, variant = null) => {
        setCartItems(prevItems => {
            // Create a unique ID for the item (productID + variantID)
            const uniqueId = variant ? `${product.id}-${variant.id}` : `${product.id}`;

            const existingItemIndex = prevItems.findIndex(item => {
                const itemUniqueId = item.variant ? `${item.product.id}-${item.variant.id}` : `${item.product.id}`;
                return itemUniqueId === uniqueId;
            });

            if (existingItemIndex > -1) {
                // Item exists, update quantity
                const newItems = [...prevItems];
                newItems[existingItemIndex].quantity += quantity;
                return newItems;
            } else {
                // New item
                return [...prevItems, { product, quantity, variant }];
            }
        });
    };

    // Remove item from cart
    const removeFromCart = (productId, variantId = null) => {
        setCartItems(prevItems => {
            return prevItems.filter(item => {
                const itemVariantId = item.variant ? item.variant.id : null;
                // Match if product ID is different OR if variant ID is different
                return item.product.id !== productId || itemVariantId !== variantId;
            });
        });
    };

    // Update quantity
    const updateQuantity = (productId, quantity, variantId = null) => {
        if (quantity < 1) return; // Prevent negative/zero quantity via update

        setCartItems(prevItems => {
            return prevItems.map(item => {
                const itemVariantId = item.variant ? item.variant.id : null;
                if (item.product.id === productId && itemVariantId === variantId) {
                    return { ...item, quantity };
                }
                return item;
            });
        });
    };

    // Clear cart
    const clearCart = () => {
        setCartItems([]);
    };

    // Computed values
    const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

    const cartTotal = cartItems.reduce((total, item) => {
        const price = item.variant ? item.variant.price : item.product.price;
        return total + (price * item.quantity);
    }, 0);

    return (
        <CartContext.Provider value={{
            cartItems,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            cartCount,
            cartTotal
        }}>
            {children}
        </CartContext.Provider>
    );
};
