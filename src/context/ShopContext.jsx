import { createContext, useState, useEffect } from "react";
import { getProducts } from "../services/productService";

import {
    getCart,
    addCartItem,
    updateCartItem,
    removeCartItem,
    clearCartItems
} from "../services/cartService";

import {
    getWishlist,
    addWishlistItem,
    removeWishlistItem
} from "../services/wishlistService";

export const Shopcontext = createContext();

const ShopContextProvider = ({ children }) => {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [cart, setCart] = useState([]);
    const [orders, setOrders] = useState([]);
    const [wishlist, setWishlist] = useState([]);

    // Fetch Products
    useEffect(() => {

        const fetchProducts = async () => {
            try {
                const data = await getProducts();
                setProducts(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();

    }, []);


    // Fetch Cart from MongoDB
    const fetchUserCart = async () => {

        const token = localStorage.getItem("token");

        if (!token) {
            setCart([]);
            return;
        }

        try {
            const data = await getCart();
            setCart(data);
        } catch (error) {
            console.log("Fetch Cart Error:", error.message);
        }
    };


    // Fetch Wishlist from MongoDB
// Fetch Wishlist from MongoDB
const fetchUserWishlist = async () => {

    const token = localStorage.getItem("token");

    if (!token) {
        setWishlist([]);
        return;
    }

    try {
        const data = await getWishlist();
        setWishlist(data);
    } catch (error) {
        console.log("Fetch Wishlist Error:", error.message);
    }
};

    // Load Cart when application starts
    useEffect(() => {

        fetchUserCart();
        fetchUserWishlist();

    }, []);


    // Add to Cart
    const addToCart = async (product) => {

        const token = localStorage.getItem("token");

        // Guest User
        if (!token) {

            setCart((prev) => {

                const existingProduct = prev.find(
                    (item) =>
                        String(item.id) === String(product.id) &&
                        item.selectsize === product.selectsize
                );

                if (existingProduct) {

                    return prev.map((item) =>
                        String(item.id) === String(product.id) &&
                        item.selectsize === product.selectsize
                            ? {
                                ...item,
                                quantity: item.quantity + product.quantity
                            }
                            : item
                    );
                }

                return [...prev, { ...product }];

            });

            return;
        }

        // Logged In User
        try {

            await addCartItem(product);

            await fetchUserCart();

        } catch (error) {

            console.log("Add Cart Error:", error.message);
            alert(error.message);

        }
    };


    // Update Quantity
    const updatequantity = async (id, quantity, selectsize) => {

        const token = localStorage.getItem("token");

        if (!token) {

            setCart((prev) =>
                prev.map((item) =>
                    String(item.id) === String(id) &&
                    item.selectsize === selectsize
                        ? { ...item, quantity }
                        : item
                )
            );

            return;
        }

        try {

            await updateCartItem(id, quantity, selectsize);

            await fetchUserCart();

        } catch (error) {
            console.log("Update Cart Error:", error.message);
        }
    };


    // Remove Cart Product
    const removeCart = async (id, selectsize) => {

        const token = localStorage.getItem("token");

        if (!token) {

            setCart((prev) =>
                prev.filter(
                    (item) =>
                        !(
                            String(item.id) === String(id) &&
                            item.selectsize === selectsize
                        )
                )
            );

            return;
        }

        try {

            await removeCartItem(id, selectsize);

            await fetchUserCart();

        } catch (error) {
            console.log("Remove Cart Error:", error.message);
        }
    };


    // Clear Cart
    const cartClear = async () => {

        const token = localStorage.getItem("token");

        if (!token) {
            setCart([]);
            return;
        }

        try {

            await clearCartItems();

            setCart([]);

        } catch (error) {
            console.log("Clear Cart Error:", error.message);
        }
    };


    // Add Order
    const addOrder = (order) => {
        setOrders((prevOrders) => [...prevOrders, order]);
    };


    // Add Wishlist
    // Add Wishlist
const addToWishlist = async (product) => {

    const token = localStorage.getItem("token");

    // Guest User
    if (!token) {

        setWishlist((prev) => {

            const alreadyExists = prev.some(
                (item) => String(item.id) === String(product.id)
            );

            if (alreadyExists) return prev;

            return [...prev, product];

        });

        return;
    }

    // Logged In User
    try {

        await addWishlistItem(product.id);

        await fetchUserWishlist();

    } catch (error) {

        console.log("Add Wishlist Error:", error.message);
        alert(error.message);

    }
};

    // Remove Wishlist
   // Remove Wishlist
const removeFromWishlist = async (id) => {

    const token = localStorage.getItem("token");

    // Guest User
    if (!token) {

        setWishlist((prev) =>
            prev.filter((item) => String(item.id) !== String(id))
        );

        return;
    }

    // Logged In User
    try {

        await removeWishlistItem(id);

        await fetchUserWishlist();

    } catch (error) {

        console.log("Remove Wishlist Error:", error.message);

    }
};


    return (

        <Shopcontext.Provider value={{

            products,
            loading,
            error,

            addToCart,
            cart,
            updatequantity,
            removeCart,
            cartClear,

            addOrder,
            orders,

            wishlist,
            addToWishlist,
            removeFromWishlist

        }}>

            {children}

        </Shopcontext.Provider>
    );
};

export default ShopContextProvider;