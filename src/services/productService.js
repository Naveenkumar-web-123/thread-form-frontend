const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const getProducts = async () => {
    try {
        const response = await fetch(`${API_URL}/api/products`);

        if (!response.ok) {
            const errorText = await response.text();
            console.log("API Status:", response.status);
            console.log("API Error:", errorText);

            throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        return data.products;

    } catch (error) {
        console.log("Product API Error:", error.message);
        throw error;
    }
};