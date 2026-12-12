import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const AddProduct = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    id: "",
    name: "",
    category: "Men",
    subcategory: "",
    type: "",
    price: "",
    originalPrice: "",
    image: "",
    badge: "",
    inStock: true,
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const slug = form.name
        .toLowerCase()
        .trim()
        .replace(/\s+/g, "-");

      const response = await fetch(
        `${API_URL}/api/products`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({
            ...form,
            id: Number(form.id),
            price: Number(form.price),
            originalPrice: Number(form.originalPrice),
            slug,
          }),
        }
      );

      const data = await response.json();

      if (response.ok && data.success !== false) {
        toast.success("Product added successfully!");
        navigate("/admin/products");
      } else {
        toast.error(data.message || "Product adding failed");
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-add-product">

      <div className="admin-page-heading">
        <div>
          <h1>Add Product</h1>
          <p>Add a new product to your store.</p>
        </div>

        <button
          className="admin-back-btn"
          onClick={() => navigate("/admin/products")}
        >
          <ArrowLeft size={18} /> Back
        </button>
      </div>

      <form className="admin-product-form" onSubmit={handleSubmit}>

        <div className="admin-form-grid">

          <div>
            <label>Product ID</label>
            <input
              type="number"
              name="id"
              value={form.id}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label>Product Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label>Category</label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
            >
              <option>Men</option>
              <option>Women</option>
              <option>Accessories</option>
              <option>Footwear</option>
            </select>
          </div>

          <div>
            <label>Subcategory</label>
            <input
              type="text"
              name="subcategory"
              value={form.subcategory}
              onChange={handleChange}
            />
          </div>

          <div>
            <label>Product Type</label>
            <input
              type="text"
              name="type"
              value={form.type}
              onChange={handleChange}
            />
          </div>

          <div>
            <label>Price</label>
            <input
              type="number"
              name="price"
              value={form.price}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label>Original Price</label>
            <input
              type="number"
              name="originalPrice"
              value={form.originalPrice}
              onChange={handleChange}
            />
          </div>

          <div>
            <label>Badge</label>
            <input
              type="text"
              name="badge"
              value={form.badge}
              onChange={handleChange}
              placeholder="New / Bestseller"
            />
          </div>

          <div className="admin-full-width">
            <label>Product Image URL</label>
            <input
              type="url"
              name="image"
              value={form.image}
              onChange={handleChange}
              required
            />
          </div>

          <div className="admin-full-width">
            <label>Stock Status</label>
            <select
              name="inStock"
              value={String(form.inStock)}
              onChange={(e) =>
                setForm({
                  ...form,
                  inStock: e.target.value === "true",
                })
              }
            >
              <option value="true">Available</option>
              <option value="false">Out of Stock</option>
            </select>
          </div>

        </div>

        <button
          type="submit"
          className="admin-add-btn"
          disabled={loading}
        >
          {loading ? "Saving..." : "Add Product"}
        </button>

      </form>

    </div>
  );
};

export default AddProduct;