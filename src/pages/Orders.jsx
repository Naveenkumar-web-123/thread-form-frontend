import React, { useState, useEffect } from "react";
import "../pages/Orders.css";
import { useNavigate } from "react-router-dom";
import { getUserOrders } from "../services/orderService";
import { GridLoader } from "react-spinners";

const Orders = () => {
  const navigate = useNavigate();

  const savedUser = JSON.parse(localStorage.getItem("loggedInUser") || "null");

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch User Orders
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        if (!savedUser?.email) {
          setError("Please login to view your orders");
          return;
        }

        const data = await getUserOrders(savedUser.email);

        console.log("ORDER DATA:", data);

        setOrders(data);
      } catch (error) {
        setError("Unable to load orders");
        console.log(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  // Loading
  if (loading) {
    return (
      <div className="orders-page orders-loading">
        <GridLoader color="#15492d" size={8} />
      </div>
    );
  }

  // Error
  if (error) {
    return (
      <div className="orders-page orders-error">
        <h1>{error}</h1>

        <button className="shop-btn" onClick={() => navigate("/account")}>
          Login
        </button>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <h1 data-aos="fade-down">My Orders</h1>

      <div className="orders-container">
        {orders.length === 0 ? (
          <div className="empty-orders">
            <h2>No Orders Yet</h2>

            <p>You haven't placed any orders yet.</p>

            <button className="shop-btn" onClick={() => navigate("/")}>
              Shop Now
            </button>
          </div>
        ) : (
          orders.map((order) => (
            <div className="order-card" key={order._id} data-aos="fade-up">
              {/* Order Header */}

              <div className="order-header">
                <div>
                  <p>Order ID</p>
                  <h3>#{order.orderId || "ID Not Found"}</h3>
                </div>

                <div>
                  <p>Order Date</p>

                  <h3>
                    {order.createdAt
                      ? new Date(order.createdAt).toLocaleDateString("en-IN")
                      : "Date Not Found"}
                  </h3>
                </div>

                <span className={`order-status ${order.status?.toLowerCase()}`}>
                  {order.status}
                </span>
              </div>

              {/* Delivery Address */}

              <div className="order-customer-details" data-aos="zoom-in">
                <h4>Delivery Address</h4>

                <p>{order.customer?.name}</p>

                <p>{order.customer?.phone}</p>

                <p>{order.customer?.address}</p>

                <p>
                  {order.customer?.city}, {order.customer?.state}
                  {" - "}
                  {order.customer?.pincode}
                </p>
              </div>

              {/* Ordered Products */}

              <div className="order-products" data-aos="fade-left">
                {order.items.map((item, index) => (
                  <div className="order-product" key={`${item.id}-${index}`}>
                    <img src={item.image} alt={item.name} />

                    <div className="order-product-details">
                      <h3>{item.name}</h3>

                      <p>Size: {item.selectsize || "N/A"}</p>

                      <p>Quantity: {item.quantity}</p>

                      <p>Price: ₹{item.price}</p>

                      <strong>₹{item.price * item.quantity}</strong>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Footer */}

              <div className="order-footer">
                <div>
                  <p>Subtotal</p>
                  <strong>₹{order.subtotal}</strong>
                </div>

                <div>
                  <p>Delivery</p>
                  <strong>
                    {order.delivery === 0 ? "Free" : `₹${order.delivery}`}
                  </strong>
                </div>

                <div>
                  <p>Payment</p>

                  <strong>
                    {order.payment === "cod"
                      ? "Cash on Delivery"
                      : order.payment === "upi"
                        ? "UPI"
                        : "Credit / Debit Card"}
                  </strong>
                </div>

                <div className="order-total">
                  <p>Total Amount</p>

                  <strong>₹{order.total}</strong>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Orders;
