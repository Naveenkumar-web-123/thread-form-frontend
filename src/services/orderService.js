const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/orders`;

// Create New Order
export const createOrder = async (orderData) => {
    try {
        const token = localStorage.getItem("token");

        const response = await fetch(API_URL, {
            method: 'POST',

            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`
            },

            body: JSON.stringify(orderData)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Failed to place order');
        }

        return data;

    } catch (error) {
        console.log('Order API Error:', error.message);
        throw error;
    }
};


// Get Logged-in User Orders
export const getUserOrders = async () => {
    try {
        const token = localStorage.getItem("token");

        const response = await fetch(API_URL, {
            method: 'GET',

            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Failed to fetch orders');
        }

        return data.orders;

    } catch (error) {
        console.log('Fetch Orders Error:', error.message);
        throw error;
    }
};