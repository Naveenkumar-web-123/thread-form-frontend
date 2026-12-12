import React from "react";
import "../pages/Wishlist.css";
import { useContext } from "react";
import { Shopcontext } from "../context/ShopContext";
import { useNavigate } from "react-router-dom";
const Wishlist = () => {
  const { wishlist, removeFromWishlist } = useContext(Shopcontext);
  const navigate = useNavigate();
  return (
    <div>
      <main className="wishlist-page">
        <div className="wishlist-heading" data-aos="fade-down">
          <p>YOUR FAVOURITES</p>
          <h1>My Wishlist</h1>
          <span>Products you love, all in one place</span>
        </div>
        <div className="wishlist-container">
          {wishlist.length === 0 ? (
            <div className="wishlist-empty" data-aos="zoom-in">
              <h2>Your Wishlist is Empty</h2>
              <p>
                save your favourite products here and come back to them anytime
              </p>
              <button onClick={() => navigate("/shop")}>
                Continue Shopping{" "}
              </button>
            </div>
          ) : (
            <div className="wishlist-products" data-aos="fade-up">
              {wishlist.map((product) => {
                return (
                  <div
                    onClick={() => {
                      navigate(`/products/${product.id}`);
                    }}
                    className="wishlist-card"
                    key={product.id}
                  >
                    <img src={product.image} alt={product.name} />
                    <h3>{product.name}</h3>
                    <p>₹{product.price}</p>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        removeFromWishlist(product.id);
                      }}
                    >
                      Remove
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Wishlist;
