import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const EditProduct = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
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

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(
          `${API_URL}/api/products/${id}`,
        );

        const data = await response.json();

        if (response.ok) {
          const product = data.product || data;

          setForm({
            name: product.name || "",
            category: product.category || "Men",
            subcategory: product.subcategory || "",
            type: product.type || "",
            price: product.price ?? "",
            originalPrice: product.originalPrice ?? "",
            image: product.image || "",
            badge: product.badge || "",
            inStock: product.inStock ?? true,
          });
        } else {
          toast.error("Product not found");
          navigate("/admin/products");
        }
      } catch (error) {
        console.log(error);
        toast.error("Unable to fetch product");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);

    try {
      const response = await fetch(`${API_URL}/api/products/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          ...form,
          price: Number(form.price),
          originalPrice: Number(form.originalPrice),
        }),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success("Product updated successfully!");
        navigate("/admin/products");
      } else {
        toast.error("Failed to update product!");
      }
    } catch (error) {
      console.log(error);
      toast.error("Somthing went wrong");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <h3>Loading product details...</h3>;
  }

  return (
    <div className="admin-add-product">
      <div className="admin-page-heading">
        <div>
          <h1>Edit Product</h1>
          <p>Update your existing product details.</p>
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
            <input type="text" value={id} disabled />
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

        <button type="submit" className="admin-add-btn" disabled={saving}>
          {saving ? "Updating..." : "Update Product"}
        </button>
      </form>
    </div>
  );
};

export default EditProduct;