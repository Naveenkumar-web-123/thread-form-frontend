import { createContext, useState, useEffect } from "react";
import { getProducts } from "../services/productService";

export const Shopcontext = createContext();

const ShopContextProvider = ({ children }) => {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [cart, setCart] = useState([]);
    const [orders, setOrders] = useState([]);
    const [wishlist, setWishlist] = useState([]);


    // Fetch Products from MongoDB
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


    // Add to Cart
    const addToCart = (product) => {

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
    };


    // Update Quantity
    const updatequantity = (id, quantity) => {

        setCart((prevCart) =>
            prevCart.map((item) =>
                item.id === id
                    ? { ...item, quantity: quantity }
                    : item
            )
        );
    };


    // Remove Cart
    const removeCart = (id) => {

        setCart((prevCart) =>
            prevCart.filter((item) => item.id !== id)
        );
    };


    // Clear Cart
    const cartClear = () => {
        setCart([]);
    };


    // Add Order
    const addOrder = (order) => {

        setOrders((preOrders) => [...preOrders, order]);

    };


    // Add Wishlist
    const addToWishlist = (product) => {

        setWishlist((prev) => {

            const alreadyExists = prev.some(
                (item) => String(item.id) === String(product.id)
            );

            if (alreadyExists) {
                return prev;
            }

            return [...prev, product];

        });
    };


    // Remove Wishlist
    const removeFromWishlist = (id) => {

        setWishlist((prev) =>
            prev.filter((item) => String(item.id) !== String(id))
        );
    };


    return (

        <Shopcontext.Provider value={{

            // Products
            products,
            loading,
            error,

            // Cart
            addToCart,
            cart,
            updatequantity,
            removeCart,
            cartClear,

            // Orders
            addOrder,
            orders,

            // Wishlist
            wishlist,
            addToWishlist,
            removeFromWishlist

        }}>

            {children}

        </Shopcontext.Provider>
    );
};

export default ShopContextProvider;