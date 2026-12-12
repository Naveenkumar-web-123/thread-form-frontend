import '../pages/Cart.css'
import { ShoppingCart } from 'lucide-react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useContext, useState } from 'react'
import { Shopcontext } from '../context/ShopContext'
import { Loading } from './Loading'

const CartImage = ({ item }) => {

  const [imageLoading, setImageLoading] = useState(true)
  const [imageError, setImageError] = useState(false)

  return (
    <div className="cart-image-container">

      {imageLoading && !imageError && (
       <strong className="loading-2"><Loading /></strong>
      )}

      {!imageError && (
        <img
          src={item.image}
          alt={item.name}
          onLoad={() => setImageLoading(false)}
          onError={() => {
            setImageLoading(false)
            setImageError(true)
          }}
        />
      )}

      {imageError && (
        <p className="image-error">Image unavailable</p>
      )}

    </div>
  )
}

const Cart = () => {

  const navigate = useNavigate()

  const {
    cart,
    updatequantity,
    removeCart
  } = useContext(Shopcontext)

  const subtotal = cart.reduce((total, item) => {
    return total + item.price * item.quantity
  }, 0)

  const delivery = subtotal >= 999 || subtotal === 0 ? 0 : 49

  const total = subtotal + delivery

  return (

    <div className='cart-page'>

      <h1 data-aos="fade-down">Your Shopping Cart</h1>

      <div className='cart-container'>

        {cart.length === 0 ? (

          <div className='empty-cart'>

            <div className='empty-cart-icon'>
              <ShoppingCart />
            </div>

            <h2>Your Cart is Empty</h2>

            <p>
              Looks like you haven't added anything to your cart yet.
            </p>

            <NavLink
              to={"/shop"}
              className={"continue-shopping-btn"}
            >
              Continue Shopping
            </NavLink>

          </div>

        ) : (

          cart.map((item) => (

            <div
              className='cart-items'
              key={`${item.id}-${item.selectsize}`}
              onClick={() => navigate(`/products/${item.id}`)}
              data-aos="fade-right"
            >

              <CartImage item={item} />

              <div className='cart-item-details'>
                <h3>{item.name}</h3>
                <p>Size: {item.selectsize}</p>
                <p>₹{item.price}</p>
              </div>

              <div className='cart-quantity'>

                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    updatequantity(
                      item.id,
                      Math.max(1, item.quantity - 1),
                      item.selectsize
                    )
                  }}
                >
                  -
                </button>

                <span>{item.quantity}</span>

                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    updatequantity(
                      item.id,
                      item.quantity + 1,
                      item.selectsize
                    )
                  }}
                >
                  +
                </button>

              </div>

              <button
                className='remove-btn'
                onClick={(e) => {
                  e.stopPropagation()
                  removeCart(item.id, item.selectsize)
                }}
              >
                Remove
              </button>

            </div>

          ))

        )}

        {cart.length > 0 && (

          <div className='cart-summary' data-aos="fade-left">

            <h2>Order Summary</h2>

            <div className='summary-row'>
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>

            <div className='summary-row'>
              <span>Delivery</span>
              <span>
                {delivery === 0 ? "Free" : `₹${delivery}`}
              </span>
            </div>

            <div className='summary-total'>
              <h3>Total</h3>
              <h3>₹{total}</h3>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              data-aos="zoom-in"
            >
              Proceed to Checkout
            </button>

          </div>

        )}

      </div>

    </div>

  )
}

export default Cart