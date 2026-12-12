import React, { useEffect, useState } from "react";
import { Search, Trash2, Plus, Pencil } from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const Products = () => {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const fetchProducts = async () => {
    try {
      const response = await fetch(`${API_URL}/api/products`);
      const data = await response.json();

      setProducts(Array.isArray(data) ? data : data.products || []);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;

    try {
      const response = await fetch(
        `${API_URL}/api/products/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        fetchProducts();
        toast.success("Product deleted successfully")
      } else {
        toast.error(data.message || "Delete failed")
      }
    } catch (error) {
        toast.error(error)
    }
  };

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      ?.toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="admin-products">

      <div className="admin-page-heading">
        <div>
          <h1>Products</h1>
          <p>Manage your store products.</p>
        </div>

        <button
          className="admin-add-btn"
          onClick={() => navigate("/admin/add-product")}
        >
          <Plus size={18} /> Add Product
        </button>
      </div>

      <div className="admin-product-filters">

        <div className="admin-search">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Men">Men</option>
          <option value="Women">Women</option>
          <option value="Accessories">Accessories</option>
          <option value="Footwear">Footwear</option>
        </select>

      </div>

      <div className="admin-product-table">
        <table>
          <thead>
            <tr>
              <th>Image</th>
              <th>Product</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredProducts.map((product) => (
              <tr key={product._id}>
                <td>
                  <img src={product.image} alt={product.name} />
                </td>

                <td>{product.name}</td>
                <td>{product.category}</td>
                <td>₹{product.price}</td>

                <td>
                  {product.inStock ? "Available" : "Out of Stock"}
                </td>

                <td>
                  <div className="admin-product-actions">

                    <button
                      className="admin-edit-btn"
                      onClick={() =>
                        navigate(`/admin/edit-product/${product.id}`)
                      }
                    >
                      <Pencil size={17} />
                    </button>

                    <button
                      className="admin-delete-btn"
                      onClick={() => handleDelete(product.id)}
                    >
                      <Trash2 size={17} />
                    </button>

                  </div>
                </td>
              </tr>
            ))}

            {filteredProducts.length === 0 && (
              <tr>
                <td colSpan="6">No products found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default Products;