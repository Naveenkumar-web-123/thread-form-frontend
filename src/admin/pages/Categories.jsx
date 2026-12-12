import React, { useEffect, useState } from "react";
import { Search, Layers } from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const Categories = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(
          `${API_URL}/api/products`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        const productList = Array.isArray(data)
          ? data
          : data.products || [];

        setProducts(productList);

      } catch (error) {
        console.log("Categories API Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const categories = [
    "Men",
    "Women",
    "Accessories",
    "Footwear",
  ];

  const categoryData = categories.map((category) => ({
    name: category,

    count: products.filter(
      (product) =>
        product.category?.trim().toLowerCase() ===
        category.toLowerCase()
    ).length,
  }));

  const filteredCategories = categoryData.filter((category) =>
    category.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="admin-categories">

      <div className="admin-page-heading">
        <div>
          <h1>Categories</h1>
          <p>View your store product categories.</p>
        </div>
      </div>

      <div className="admin-product-filters">
        <div className="admin-search">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {loading ? (
        <p>Loading categories...</p>
      ) : (
        <div className="admin-category-grid">

          {filteredCategories.map((category) => (
            <div
              className="admin-category-card"
              key={category.name}
            >
              <Layers size={28} />

              <h2>{category.name}</h2>

              <p>{category.count} Products</p>
            </div>
          ))}

          {filteredCategories.length === 0 && (
            <p>No categories found.</p>
          )}

        </div>
      )}

    </div>
  );
};

export default Categories;