const API_URL = 'http://localhost:5000/api/products';

export const getProducts = async () => {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
              const errorText = await response.text();
               console.log("API Status:", response.status);
                console.log("API Error:", errorText);
            throw new Error('Failed to fetch products');
        }

        const data = await response.json();

        return data.products;

    } catch (error) {
        console.log('Product API Error:', error.message);
        throw error;
    }
};