import '../pages/ProductDetails.css'
import { useParams, useNavigate } from 'react-router-dom'
import Snackbar from "@mui/material/Snackbar"
import Alert from "@mui/material/Alert"
import { Star, Heart, ShoppingCart, Zap } from "lucide-react"
import ProductCard from '../components/ProductCard'
import Footer from '../components/Footer'
import { GridLoader } from 'react-spinners'
import { useContext, useEffect, useState } from 'react'
import { Shopcontext } from '../context/ShopContext'
import { Loading } from './Loading'


const ProductDetails = () => {

  const { id } = useParams()
  const navigate = useNavigate()

  const { 
    products,
    loading,
    error,
    addToCart,
    wishlist,
    addToWishlist,
    removeFromWishlist
  } = useContext(Shopcontext)

  const product = products.find(
    (product) => String(product.id) === String(id)
  )

  const [selectsize, setSelectSize] = useState("")
  const [quantity, setQuantity] = useState(1)

  const [openSnackbar, setOpenSnackbar] = useState(false)
  const [snackbarMessage, setSnackbarMessage] = useState("")
  const [snackbarSeverity, setSnackbarSeverity] = useState("success")
  const [imageLoading, setImageLoading] = useState(true)
  const [imageError, setImageError] = useState(false)

useEffect(() => {
  window.scrollTo(0,0)
  setImageLoading(false);
  setImageError(false);
}, [id]);


  // Loading
  if (loading) {
    return (
    <strong className='Loading'><Loading/></strong>
    )
  }

  // API Error
  if (error) {
    return <h2 className="details-error">{error}</h2>
  }

  // Product not found
  if (!product) {
    return <h2>Product not found</h2>
  }

  // Check wishlist
  const isWishlist = wishlist.some(
    (item) => String(item.id) === String(product.id)
  )

  // Snackbar function
  const showMessage = (message, severity = "success") => {
    setSnackbarMessage(message)
    setSnackbarSeverity(severity)
    setOpenSnackbar(true)
  }

  // Validate product size
  const validateSize = () => {

    if (!selectsize) {
      showMessage("Please select a size", "warning")
      return false
    }

    return true
  }

  // Add to Cart
  const handleAddToCart = () => {

    if (!validateSize()) return

    addToCart({
      ...product,
      selectsize,
      quantity
    })

    showMessage("Product added to cart successfully")
  }

  // Buy Now
  const handleBuyNow = () => {

    if (!validateSize()) return

    addToCart({
      ...product,
      selectsize,
      quantity
    })

    navigate('/checkout')
  }

  // Wishlist
  const handleWishlist = () => {

    if (isWishlist) {
      removeFromWishlist(product.id)
      showMessage("Removed from wishlist", "info")
    } else {
      addToWishlist(product)
      showMessage("Added to wishlist successfully", "success")
    }
  }

  // Related Products
  const relatedProducts = products
    .filter(
      (item) =>
        item.category === product.category &&
        String(item.id) !== String(product.id)
    )
    .slice(0, 4)

  return (

    <div>

      <div className='product-details-page'>

        <section className='product-details'>

          {/* Product Image */}

          <div className='product-details-image'data-aos="fade-right">

            {imageLoading && !imageError && (
              <div className="details-image-loader">
                <GridLoader
                  color="#15492d"
                  size={10}
                />
              </div>
            )}

            {!imageError && (
              <img
                src={product.image}
                alt={product.name}
                onLoad={() => setImageLoading(false)}
                onError={() => {
                  setImageLoading(false)
                  setImageError(true)
                }}
              />
            )}

            {imageError && (
              <p className="image-error">
                Image unavailable
              </p>
            )}

          </div>

          {/* Product Information */}

          <div className='product-details-info' data-aos="fade-left">

            <p className='product-details-category'>
              {product.category}
            </p>

            <h1>{product.name}</h1>

            {/* Rating */}

            <div className='product-details-rating'>

              {[1, 2, 3, 4, 5].map((star) => (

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

              ))}

              <span>{product.rating}</span>
              <span>{product.reviews}</span>

            </div>

            {/* Price */}

            <div className='product-details-price'>
              ₹{product.price}
            </div>

            {/* Description */}

            <p className='product-description'>
              {product.description}
            </p>

            {/* Size Selection */}

            <div className='product-size' data-aos="fade-up">

              <h3>Select Size</h3>

              <div className='size-options'>

                {(product.sizes?.length ? product.sizes : ["One Size"]).map((size) => (

                  <button
                    type="button"
                    key={size}
                    className={
                      selectsize === size
                        ? "size-btn-selected"
                        : "size-btn"
                    }
                    onClick={() => setSelectSize(size)}
                  >
                    {size}
                  </button>

                ))}

              </div>

            </div>

            {/* Quantity */}

            <div className='product-quantity' data-aos="fade-up">

              <h3>Quantity</h3>

              <div className='quantity-controls'>

                <button
                  type="button"
                  onClick={() =>
                    setQuantity(quantity > 1 ? quantity - 1 : 1)
                  }
                >
                  -
                </button>

                <span>{quantity}</span>

                <button
                  type="button"
                  onClick={() =>
                    setQuantity(quantity < 10 ? quantity + 1 : 10)
                  }
                >
                  +
                </button>

              </div>

            </div>

            {/* Action Buttons */}

            <div className="product-action-buttons" data-aos="zoom-in">

              <button
                type="button"
                className="details-cart-btn"
                onClick={handleAddToCart}
              >
                <ShoppingCart size={18} />
                Add to Cart
              </button>

              <button
                type="button"
                className="buy-now-btn"
                onClick={handleBuyNow}
              >
                <Zap size={18} />
                Buy Now
              </button>

            </div>

            {/* Wishlist Button */}

            <button
              type="button"
              className='wishlist-btn'
              onClick={handleWishlist}
            >

              <Heart
                size={18}
                fill={isWishlist ? "currentColor" : "none"}
              />

              {isWishlist
                ? "Remove from Wishlist"
                : "Add to Wishlist"
              }

            </button>

            {/* Delivery Information */}

            <div className="delivery-info">

              <h3>Delivery Information</h3>

              <p>🚚 Free delivery on orders above ₹999</p>
              <p>📦 Usually delivered within 3-5 days</p>
              <p>↩️ Easy 7 days return & exchange</p>

            </div>

          </div>

          {/* Snackbar */}

          <Snackbar
            open={openSnackbar}
            autoHideDuration={2500}
            onClose={() => setOpenSnackbar(false)}
          >

            <Alert
              onClose={() => setOpenSnackbar(false)}
              severity={snackbarSeverity}
              variant="filled"
              sx={{ width: "100%" }}
            >
              {snackbarMessage}
            </Alert>

          </Snackbar>

        </section>

        {/* Related Products */}

        <section className='related-products' data-aos="fade-up">

          <h2>You May Also Like</h2>

          <div className='related-products-grid'>

            {relatedProducts.map((item) => (

              <ProductCard
                key={item.id}
                product={item}
              />

            ))}

          </div>

        </section>

      </div>

      <Footer />

    </div>

  )
}

export default ProductDetails