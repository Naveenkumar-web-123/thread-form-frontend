import React, { useContext, useEffect } from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import CardActionArea from "@mui/material/CardActionArea";
import { Heart, ShoppingCartPlus, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./ProductCard.css";
import { Shopcontext } from "../context/ShopContext";
import { useState } from "react";
import { GridLoader } from "react-spinners";
const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  const { addToCart, addToWishlist, wishlist, removeFromWishlist } =
    useContext(Shopcontext);

  console.log(wishlist);

  const [imageLoading, setImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageLoading(true);
    setImageError(false);
  }, [product.image]);
  return (
    <div className="product-div">
      <div className="product-card" data-aos="fade-up">
        <Card sx={{ maxWidth: "100%", width: "100%" }}>
          <CardActionArea onClick={() => navigate(`/products/${product.id}`)}>
            <CardContent>
              {product.isNew && <span className="new-badge">NEW</span>}

              <div className="product-image-container">
                {imageLoading && !imageError && (
                  <div className="product-image-loader">
                    <GridLoader color="#15492d" size={8} />
                  </div>
                )}

                {!imageError && (
                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-image"
                    loading="eager"
                    style={{
                      width: "100%",
                      height: "240px",
                      objectFit: "cover",
                      display: "block",
                      position: "relative",
                      zIndex: 10,
                      opacity: 1,
                      visibility: "visible",
                    }}
                    onLoad={() => setImageLoading(false)}
                    onError={() => {
                      setImageLoading(false);
                      setImageError(true);
                    }}
                  />
                )}

                {imageError && <p className="image-error">Image unavailable</p>}
              </div>

              <Typography className="product-name">
                {product.name}
                <div className="product-rating">
                  <div className="stars">
                    {[1, 2, 3, 4, 5].map((star) => {
                      return (
                        <Star
                          strokeWidth={3}
                          key={star}
                          size={16}
                          className={
                            star <= Math.round(product.rating)
                              ? "star filled"
                              : "star"
                          }
                        />
                      );
                    })}
                  </div>
                  <Typography variant="body2" sx={{ color: "text.secondary" }}>
                    {product.rating} ({product.reviews})
                  </Typography>
                </div>
              </Typography>
              {product.originalPrice > product.price && (
                <span className="discount-badge">
                  {Math.round(
                    ((product.originalPrice - product.price) /
                      product.originalPrice) *
                      100,
                  )}{" "}
                  %OFF
                </span>
              )}
              <div className="product-prices">
                <Typography className="product-price">
                  ₹{product.price}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: "text.secondary" }}
                  className="original-price"
                >
                  ₹{product.originalPrice}
                </Typography>
              </div>

              <div className="product-action">
                <Heart
                  color={
                    wishlist.some(
                      (item) => String(item.id) === String(product.id),
                    )
                      ? "#e63946"
                      : "#1d491d"
                  }
                  fill={
                    wishlist.some(
                      (item) => String(item.id) === String(product.id),
                    )
                      ? "#e63949"
                      : "none"
                  }
                  strokeWidth={3}
                  size={30}
                  className="action-icon  wishlist-icon"
                  onClick={(e) => {
                    e.stopPropagation();
                    const iswishlist = wishlist.some(
                      (item) => String(item.id) === String(product.id),
                    );
                    if (iswishlist) {
                      removeFromWishlist(product.id);
                    } else {
                      addToWishlist(product);
                    }
                  }}
                />

                <div className="product-cart">
                  <button
                    className="add-cart-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart({ ...product, quantity: 1, selectsize: 1 });
                    }}
                  >
                    <ShoppingCartPlus
                      color="#a3d8a3"
                      strokeWidth={2}
                      size={20}
                      className="cart-icon"
                    />
                    Add to Cart
                  </button>
                </div>
              </div>
            </CardContent>
          </CardActionArea>
        </Card>
      </div>
    </div>
  );
};

export default ProductCard;
