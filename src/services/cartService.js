const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/cart`;

const getToken = () => localStorage.getItem("token");

const authHeaders = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${getToken()}`,
});

// Get Cart
export const getCart = async () => {
    const response = await fetch(API_URL, {
        headers: authHeaders(),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to fetch cart");
    }

    return data.cart;
};

// Add Cart
export const addCartItem = async (product) => {
    const response = await fetch(`${API_URL}/add`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({
            productId: product.id,
            quantity: product.quantity,
            selectsize: product.selectsize,
        }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to add cart");
    }

    return data;
};

// Update Cart
export const updateCartItem = async (productId, quantity, selectsize) => {
    const response = await fetch(`${API_URL}/update`, {
        method: "PUT",
        headers: authHeaders(),
        body: JSON.stringify({ productId, quantity, selectsize }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to update cart");
    }

    return data;
};

// Remove Cart
export const removeCartItem = async (productId, selectsize) => {
    const response = await fetch(`${API_URL}/remove`, {
        method: "DELETE",
        headers: authHeaders(),
        body: JSON.stringify({ productId, selectsize }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to remove cart item");
    }

    return data;
};

// Clear Cart
export const clearCartItems = async () => {
    const response = await fetch(`${API_URL}/clear`, {
        method: "DELETE",
        headers: authHeaders(),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to clear cart");
    }

    return data;
};