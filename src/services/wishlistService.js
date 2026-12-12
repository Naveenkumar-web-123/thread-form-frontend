const API_URL = "http://localhost:5000/api/wishlist";

const getToken = () => localStorage.getItem("token");

const authHeaders = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${getToken()}`
});


// Get Wishlist
export const getWishlist = async () => {

    const response = await fetch(API_URL, {
        headers: authHeaders()
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to fetch wishlist");
    }

    return data.wishlist;
};


// Add Wishlist
export const addWishlistItem = async (productId) => {

    const response = await fetch(`${API_URL}/add`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({ productId })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to add wishlist");
    }

    return data;
};


// Remove Wishlist
export const removeWishlistItem = async (productId) => {

    const response = await fetch(`${API_URL}/remove/${productId}`, {
        method: "DELETE",
        headers: authHeaders()
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to remove wishlist");
    }

    return data;
};
