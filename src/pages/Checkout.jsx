import React, { useContext, useState, useEffect } from "react";
import "../pages/Checkout.css";
import { useForm } from "react-hook-form";
import { Shopcontext } from "../context/ShopContext";
import { GridLoader } from "react-spinners";
import { createOrder } from "../services/orderService";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast"

const CheckoutImage = ({ item }) => {
  const [imageLoading, setImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  return (
    <div className="checkout-image-container">
      {imageLoading && !imageError && (
        <div className="checkout-image-loader">
          <GridLoader color="#15492d" size={6} />
        </div>
      )}

      {!imageError && (
        <img
          src={item.image}
          alt={item.name}
          onLoad={() => setImageLoading(false)}
          onError={() => {
            setImageLoading(false);
            setImageError(true);
          }}
        />
      )}

      {imageError && <p className="image-error">Image unavailable</p>}
    </div>
  );
};

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, cartClear, addOrder } = useContext(Shopcontext);
  const [orderLoading, setOrderLoading] = useState(false);

  // Get Logged In User
  const savedUser = JSON.parse(localStorage.getItem("loggedInUser") || "null");

  // Saved Addresses
  const addresses = savedUser?.addresses || [];

  // Selected Address
  const [selectedAddressId, setSelectedAddressId] = useState("");

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm();

  const subtotal = cart.reduce((totel, item) => {
    return totel + item.price * item.quantity;
  }, 0);

  const delivery = subtotal >= 999 || subtotal === 0 ? 0 : 49;

  const total = subtotal + delivery;

  useEffect(() => {
    if (addresses.length > 0) {
      const defaultAddress =
        addresses.find((item) => item.isDefault) || addresses[0];

      setSelectedAddressId(String(defaultAddress.id));

      setValue("name", defaultAddress.name);
      setValue("phone", defaultAddress.phone);
      setValue("address", defaultAddress.address);
      setValue("state", defaultAddress.state);
      setValue("city", defaultAddress.city);
      setValue("pincode", defaultAddress.pincode);
    }
  }, []);

  const onsubmit = async (data) => {
    if (cart.length === 0) {
      toast.error("Your cart is empty!");
      return;
    }

    const order = {
      id: `ORD-${Date.now()}`,

      customer: {
        name: data.name,
        email: savedUser?.email,
        phone: data.phone,
        address: data.address,
        city: data.city,
        state: data.state,
        pincode: data.pincode,
      },

      items: [...cart],
      subtotal,
      delivery,
      total,
      payment: data.payment,
    };

    try {
      setOrderLoading(true);

      const response = await createOrder(order);

      if (response.success) {
        addOrder(order);

        cartClear();
        toast.success("Your order has been successfully placed.")
        navigate("/order-success", { state: { order } });
      }
    } catch (error) {
      console.log("Order Failed:", error.message);
      toast.error(error.message || "Unable to place order. Please try again.")
    } finally {
      setOrderLoading(false);
    }
  };

  return (
    <div>
      <div className="checkout-page">
        <h1>Checkout</h1>

        <div className="checkout-heading" data-aos="fade-down">
          <p>SECURE CHCKOUT</p>
          <h1>Complete Your Order</h1>
        </div>

        <div className="checkout-container">
          <form onSubmit={handleSubmit(onsubmit)}>
            {/* Saved Address Selection */}

            {addresses.length > 0 && (
              <div className="saved-checkout-address"  data-aos="fade-right">
                <h2>Select Delivery Address</h2>

                <div className="checkout-address-list">
                  {addresses.map((item) => (
                    <label
                      className={`checkout-address-option ${
                        String(selectedAddressId) === String(item.id)
                          ? "selected"
                          : ""
                      }`}
                      key={item.id}
                    >
                      <input
                        type="radio"
                        name="deliveryAddress"
                        value={item.id}
                        checked={String(selectedAddressId) === String(item.id)}
                        onChange={() => {
                          setSelectedAddressId(String(item.id));

                          setValue("name", item.name);
                          setValue("phone", item.phone);
                          setValue("address", item.address);
                          setValue("city", item.city);
                          setValue("pincode", item.pincode);
                          setValue("state", item.state);
                        }}
                      />

                      <div>
                        <h4>
                          {item.type}
                          {item.isDefault && <span> (Default)</span>}
                        </h4>

                        <p>{item.name}</p>
                        <p>{item.phone}</p>
                        <p>{item.address}</p>
                        <p>
                          {item.city} - {item.pincode}
                        </p>
                        <p>{item.state}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            )}

            <div className="checkout-form"  data-aos="fade-right">
              {/* Name */}
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your fullname"
                  {...register("name", { required: "Full name is required" })}
                />
                {errors.name && <p className="error">{errors.name.message}</p>}
              </div>

              {/* {phone} */}
              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  placeholder="Enter your 10-digit phone number"
                  {...register("phone", {
                    required: "Phone number is required",
                    pattern: {
                      value: /^[6-9]\d{9}$/,
                      message: "Enter a valid 10-digit phone number",
                    },
                  })}
                />
                {errors.phone && (
                  <p className="error">{errors.phone.message}</p>
                )}
              </div>

              {/* {address} */}
              <div className="form-group">
                <label>Address</label>
                <textarea
                  rows={4}
                  placeholder="House No, Street, Area"
                  {...register("address", { required: "Address is required" })}
                />
                {errors.address && (
                  <p className="error">{errors.address.message}</p>
                )}
              </div>

              {/* {city+state} */}
              <div className="form-row">
                <div className="form-group">
                  <label>City</label>
                  <input
                    type="text"
                    placeholder="City"
                    {...register("city", { required: "city is required" })}
                  />
                  {errors.city && (
                    <p className="error">{errors.city.message}</p>
                  )}
                </div>

                <div className="form-group">
                  <label>State</label>
                  <input
                    type="text"
                    placeholder="State"
                    {...register("state", { required: "State is required" })}
                  />
                  {errors.state && (
                    <p className="error">{errors.state.message}</p>
                  )}
                </div>
              </div>

              {/* {pincode} */}
              <div className="form-group">
                <label>Pincode</label>
                <input
                  type="text"
                  placeholder="6-digit pincode"
                  {...register("pincode", {
                    required: "Pincode is required",
                    pattern: {
                      value: /^[1-9][0-9]{5}$/,
                      message: "Enter a valid 6-digit pincode",
                    },
                  })}
                />
                {errors.pincode && (
                  <p className="error">{errors.pincode.message}</p>
                )}
              </div>
            </div>

            {/* {payment} */}

            <div className="cheakout-section"  data-aos="fade-right">
              <h2>Payment Method</h2>

              <div className="payment-options">
                <label className="payment-option">
                  <input
                    type="radio"
                    value="cod"
                    {...register("payment", {
                      required: "Please select a payment method",
                    })}
                  />
                  <span>Cash on Delivery</span>
                </label>

                <label className="payment-option">
                  <input
                    type="radio"
                    value="upi"
                    {...register("payment", {
                      required: "Please select a payment method",
                    })}
                  />
                  <span>UPI</span>
                </label>

                <label className="payment-option">
                  <input
                    type="radio"
                    value="card"
                    {...register("payment", {
                      required: "Please select a payment method",
                    })}
                  />
                  <span>Credit / Debit Card</span>
                </label>
              </div>
              {errors.payment && (
                <p className="error">{errors.payment.message}</p>
              )}
            </div>
            <button
            data-aos="zoom-in"
              type="submit"
              className="place-order-btn"
              disabled={orderLoading}
            >
              {orderLoading ? "Placing Order..." : "Place Order"}
            </button>
          </form>
        </div>

        {/* {right side} */}

        <div className="checkout-summary"  data-aos="fade-right">
          <h2>Your Order</h2>
          <div className="checkout-products">
            {cart.map((item) => (
              <div className="checkout-item" key={item.id}>
                <CheckoutImage item={item} />

                <div className="checkout-item-info">
                  <h3>{item.name}</h3>
                  <p>Size: {item.selectsize}</p>
                  <p>
                    ₹{item.price} x {item.quantity}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="checkout-price">
            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>

            <div className="summary-row">
              <span>Delivery</span>
              <span>{delivery === 0 ? "Free" : `₹${delivery}`}</span>
            </div>

            <div className="summary-total">
              <span>Total</span>
              <span>₹{total}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
