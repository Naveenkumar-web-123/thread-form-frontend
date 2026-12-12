import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Check,
  Package,
  ShoppingBag,
  ArrowRight,
  MapPin,
  CreditCard,
  Truck,
} from "lucide-react";

import "./OrderSuccess.css";

const OrderSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const order = location.state?.order;

  useEffect(()=>{
     window.scrollTo(0,0)
  })

  // Direct page access or refresh protection

  if (!order) {
    return (
      <div className="success-empty">
        <h2>No Order Details Found</h2>
        <p>Please place an order first.</p>

        <button onClick={() => navigate("/shop")}>
          Go Shopping
        </button>
      </div>
    );
  }

  const customer = order.customer;

  const paymentMethod = {
    cod: "Cash on Delivery",
    upi: "UPI",
    card: "Credit / Debit Card",
  };

  return (
    <div className="order-success-page">

      <div className="success-container">

        {/* SUCCESS ICON */}

        <div className="success-icon" data-aos="zoom-in">
          <div className="success-icon-circle">
            <Check size={42} strokeWidth={3} />
          </div>
        </div>

        {/* SUCCESS MESSAGE */}

        <div className="success-heading" data-aos="fade-up">
          <p className="success-label">ORDER CONFIRMED</p>

          <h1>Thank You For Your Order!</h1>

          <p>
            Your order has been successfully placed.
            We are getting it ready for you.
          </p>
        </div>

        {/* ORDER ID */}

        <div className="success-order-id" data-aos="fade-up">
          <span>Order ID</span>
          <h3>{order.id}</h3>
        </div>

        {/* ORDER DETAILS */}

        <div className="success-details" data-aos="fade-up">

          <div className="success-section-heading">
            <Package size={22} />
            <h2>Order Details</h2>
          </div>

          {/* PRODUCTS */}

          <div className="success-products">

            {order.items?.map((item, index) => (
              <div className="success-product" key={item.id || index}>

                <img
                  src={item.image}
                  alt={item.name}
                />

                <div className="success-product-info">
                  <h3>{item.name}</h3>

                  <p>Size: {item.selectsize}</p>

                  <p>Quantity: {item.quantity}</p>
                </div>

                <h4>
                  ₹{item.price * item.quantity}
                </h4>

              </div>
            ))}

          </div>

          {/* PRICE DETAILS */}

          <div className="success-price-details">

            <div>
              <span>Subtotal</span>
              <span>₹{order.subtotal}</span>
            </div>

            <div>
              <span>Delivery</span>
              <span>
                {order.delivery === 0
                  ? "Free"
                  : `₹${order.delivery}`}
              </span>
            </div>

            <div className="success-total">
              <span>Total Amount</span>
              <span>₹{order.total}</span>
            </div>

          </div>

          {/* DELIVERY DETAILS */}

          <div className="success-delivery" data-aos="fade-right">

            <div className="success-section-heading">
              <MapPin size={22} />
              <h2>Delivery Address</h2>
            </div>

            <h3>{customer?.name}</h3>

            <p>{customer?.phone}</p>

            <p>{customer?.address}</p>

            <p>
              {customer?.city} - {customer?.pincode}
            </p>

            <p>{customer?.state}</p>

          </div>

          {/* PAYMENT DETAILS */}

          <div className="success-payment" data-aos="fade-left">

            <div className="success-section-heading">
              <CreditCard size={22} />
              <h2>Payment Information</h2>
            </div>

            <div className="success-payment-row">
              <span>Payment Method</span>

              <strong>
                {paymentMethod[order.payment] || order.payment}
              </strong>
            </div>

            <div className="success-payment-row">
              <span>Order Status</span>

              <strong className="success-status">
                Confirmed
              </strong>
            </div>

          </div>

        </div>

        {/* DELIVERY MESSAGE */}

        <div className="success-delivery-message">
          <Truck size={24} />

          <div>
            <h3>Your Order Is On Its Way!</h3>
            <p>
              Thank you for shopping with THREAD & FORM.
            </p>
          </div>
        </div>

        {/* BUTTONS */}

        <div className="success-buttons">

          <button
            data-aos="zoom-in"
            className="success-orders-btn"
            onClick={() => navigate("/orders")}
          >
            <Package size={18} />
            View My Orders
          </button>

          <button
           data-aos="zoom-in"
            className="success-shopping-btn"
            onClick={() => navigate("/shop")}
          >
            <ShoppingBag size={18} />
            Continue Shopping
            <ArrowRight size={18} />
          </button>

        </div>

      </div>

    </div>
  );
};

export default OrderSuccess;