import React, { useState } from "react";
import { Plus, Trash2, Tag } from "lucide-react";
import toast from "react-hot-toast";

const Coupons = () => {
  const [coupons, setCoupons] = useState([
    {
      id: 1,
      code: "WELCOME10",
      discount: 10,
      type: "Percentage",
      minOrder: 500,
    },
    {
      id: 2,
      code: "THREAD20",
      discount: 20,
      type: "Percentage",
      minOrder: 1000,
    },
  ]);

  const [form, setForm] = useState({
    code: "",
    discount: "",
    type: "Percentage",
    minOrder: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addCoupon = (e) => {
    e.preventDefault();

    if (!form.code || !form.discount) {
        toast.error("Please enter coupon code and discount")
      return;
    }

    const newCoupon = {
      id: Date.now(),
      code: form.code.toUpperCase(),
      discount: Number(form.discount),
      type: form.type,
      minOrder: Number(form.minOrder || 0),
    };

    setCoupons([...coupons, newCoupon]);

    setForm({
      code: "",
      discount: "",
      type: "Percentage",
      minOrder: "",
    });
  };

  const deleteCoupon = (id) => {
    setCoupons(coupons.filter((coupon) => coupon.id !== id));
  };

  return (
    <div className="admin-page">
      <div className="admin-page-heading">
        <div>
          <h2>Coupons</h2>
          <p>Manage your store discount coupons</p>
        </div>
      </div>

      <form className="admin-coupon-form" onSubmit={addCoupon}>
        <h3><Tag size={20} /> Create New Coupon</h3>

        <div className="admin-coupon-fields">
          <input
            type="text"
            name="code"
            placeholder="Coupon Code"
            value={form.code}
            onChange={handleChange}
          />

          <input
            type="number"
            name="discount"
            placeholder="Discount"
            min="1"
            value={form.discount}
            onChange={handleChange}
          />

          <select name="type" value={form.type} onChange={handleChange}>
            <option value="Percentage">Percentage (%)</option>
            <option value="Fixed">Fixed Amount (₹)</option>
          </select>

          <input
            type="number"
            name="minOrder"
            placeholder="Minimum Order Amount"
            min="0"
            value={form.minOrder}
            onChange={handleChange}
          />

          <button type="submit">
            <Plus size={18} /> Add Coupon
          </button>
        </div>
      </form>

      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Coupon Code</th>
              <th>Discount</th>
              <th>Minimum Order</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {coupons.map((coupon) => (
              <tr key={coupon.id}>
                <td><strong>{coupon.code}</strong></td>
                <td>
                  {coupon.type === "Percentage"
                    ? `${coupon.discount}%`
                    : `₹${coupon.discount}`}
                </td>
                <td>₹{coupon.minOrder}</td>
                <td>
                  <button
                    className="admin-delete-btn"
                    onClick={() => deleteCoupon(coupon.id)}
                  >
                    <Trash2 size={17} />
                  </button>
                </td>
              </tr>
            ))}

            {coupons.length === 0 && (
              <tr>
                <td colSpan="4">No coupons available</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Coupons;