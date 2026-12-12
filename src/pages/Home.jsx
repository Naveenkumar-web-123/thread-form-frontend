import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "./Home.css";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import ProductCard from "../components/ProductCard";
import { useContext } from "react";
import { Shopcontext } from "../context/ShopContext";
import {FadeLoader } from "react-spinners";
import Typography from "@mui/material/Typography";
import { useNavigate } from "react-router-dom";
import { Truck, RotateCwFadingClock, ShieldCheck, Headset} from "lucide-react";
import Footer from "../components/Footer";
import {Loading} from "./Loading";


const Home = () => {
  const navigate = useNavigate();
  const {products,error,loading } = useContext(Shopcontext);
  return (
    <div>
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000 }}
        loop={true}
        className="hero-swiper"
      >
        <SwiperSlide>
          <section className="banner-main slide-one">
            <div className="banner-content">
              <p className="banner-title">NEW SEASON 2026</p>
              <h1>Style That Speaks For You</h1>
              <p className="banner-description">
                Discover out latest fashion collection for men and women
              </p>
              <button className="banner-btn">Shop Collection</button>
            </div>
          </section>
        </SwiperSlide>
        <SwiperSlide>
          <section className="banner-main slide-two">
            <div className="banner-content">
              <p className="banner-title">MEN'S COLLECTION</p>
              <h1>Modern Looks. Everyday Confidence.</h1>
              <p className="banner-description">
                Explore our latest collection designed for every occasion.
              </p>
              <button className="banner-btn">Shop Men</button>
            </div>
          </section>
        </SwiperSlide>
        <SwiperSlide>
          <section className="banner-main slide-three">
            <div className="banner-content">
              <p className="banner-title">WOMEN'S COLLECTION</p>
              <h1>Elegance In Every Detail.</h1>
              <p className="banner-description">
                Discover timeless styles made for your everyday wardrobe.
              </p>
              <button className="banner-btn"> Shop Women</button>
            </div>
          </section>
        </SwiperSlide>
      </Swiper>


      {/* categories */}
      <section className="categories" data-aos="fade-up">
        <div className="categories-heading">
          <p>EXPLORE COLLECTIONS</p>
          <h2>Shop By Category</h2>
        </div>
        <div className="category-grid">
          <div className="category-card">
            <img src="/public/images/men.jpg" alt="" />
            <div className="gategory-content">
              <h3>Men</h3>
              <button>Shop Now</button>
            </div>
          </div>

          <div className="category-card">
            <img src="/public/images/women.jpg" alt="" />
            <div className="gategory-content">
              <h3>Women</h3>
              <button>Shop Now</button>
            </div>
          </div>

          <div className="category-card">
            <img src="/public/images/footwear1.jpg" alt="" />
            <div className="gategory-content">
              <h3>Footwear</h3>
              <button>Shop Now</button>
            </div>
          </div>

          <div className="category-card">
            <img src="/public/images/acc.jpg" alt="" />
            <div className="gategory-content">
              <h3>Accessories</h3>
              <button>Shop Now</button>
            </div>
          </div>
        </div>
      </section>

      {/* Arrivals section */}\
      <section className="new-arrivals" >
        <div className="arrivals-heading" data-aos="fade-up">
          <p>JUST IN</p>
          <h2>New Arrivals</h2>
          <span>Fresh style, made every occasion</span>
        </div>

        {loading ? (
           <strong className="loading-1"><Loading/></strong>
        ) : error ? (
          <p>{error}</p>
        ) : (
          <div className="arrivals-grid" data-aos="fade-up">
            {products
              .filter((product) => product.isNew)
              .slice(0, 4)
              .map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
          </div>
        )}
        <div className="view-all-wrapper">
          <button className="view-all-btn" onClick={() => navigate("/shop")}>
            View All Products
          </button>
        </div>
      </section>


      {/* best sellers */}
      <section className="best-sellers" data-aos="fade-up">
        <div className="section-heading">
          <p>POPULAR PICKS</p>
          <h2>Best Sellers</h2>
          <span>Our most-loved styles</span>
        </div>

        <div className="best-sellers-grid">
         {loading ? (
          <strong className="loading-2"><Loading /></strong>
        ) : error ? (
          <p>{error}</p>
        ) :(
            products
            .filter((product) => product.isBestSeller)
            .slice(0, 4)
            .map((product) => {
              return <ProductCard product={product} key={product.id} />;
            })
        )}
        </div>
      </section>


      {/* offer banner */}
      <section className="offer-banner" data-aos="fade-right">
        <img
          src="https://marketplace.canva.com/EAFYElY5EE4/1/0/800w/canva-brown-and-white-modern-fashion-banner-landscape-2uXtgbkdkec.jpg"
          alt="Special Offer"
        />

        <div className="offer-content">
          <Typography className="offer-small">LIMITED TIME OFFER</Typography>

          <Typography className="offer-title">Flat 30% off</Typography>

          <Typography className="offer-text">On selected styles</Typography>

          <button className="offer-btn">Shop Now</button>
        </div>
      </section>


      {/* Features */}
      <section className="features-section" data-aos="fade-up">
        <div className="feature-item">
          <Truck color="#000000" strokeWidth={3} />
          <h3>Fast Delivery</h3>
          <p>Quick and reliable delivery</p>
        </div>

        <div className="feature-item">
          <RotateCwFadingClock color="#000000" strokeWidth={3} />
          <h3>Easy Returns</h3>
          <p>Simple and hassle-free returns</p>
        </div>

        <div className="feature-item">
          <ShieldCheck color="#000000" strokeWidth={3} />
          <h3>Secure Payment</h3>
          <p>100% secure payment</p>
        </div>

        <div className="feature-item">
          <Headset color="#000000" strokeWidth={3} />
          <h3>Customer Support</h3>
          <p>We're here to help you</p>
        </div>
      </section>


      {/* Newsletter */}
      <section className="newsletter-section" data-aos="zoom-in">
        <div className="newsletter-content">
          <p className="newsletter-label">STAY UPDATED</p>
          <h2>Get 10% Off Your first Order</h2>
          <p>
            Subscribe to our newletter and be the first to know about new
            arrivals and special offers
          </p>

          <div className="newsletter-form">
            <input type="email" placeholder="Enter your email address" />
            <button>Subscribe</button>
          </div>
        </div>
      </section>
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;
