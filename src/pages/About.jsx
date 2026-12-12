import React from 'react'
import { useNavigate } from 'react-router-dom'
import './about.css'

const About = () => {

  const navigate = useNavigate()

  return (
    <main className="about-page">

      {/* About Hero */}

      <section className="about-hero" data-aos="fade-up">
        <div className="about-hero-content">
          <p>WELCOME TO THREAD & FORM</p>
          <h1>Fashion Made For You</h1>
          <span>
            Discover your style. Express your personality.
          </span>
        </div>
      </section>


      <section className="about-story">

        <div className="about-story-image" data-aos="zoom-in">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900"
            alt="Fashion Store"
          />
        </div>

        <div className="about-story-content" data-aos="fade-left">
          <p>OUR STORY</p>

          <h2>More Than Just Fashion</h2>

          <span>
            At Thread & Form, we believe fashion is a way
            to express who you are. Our collection brings
            together modern trends, timeless styles and
            everyday essentials.
          </span>

          <span>
            From clothing to accessories, we make it easy
            to discover styles that match your personality.
          </span>
        </div>

      </section>




      <section className="about-mission" data-aos="fade-right">

        <p>WHAT WE BELIEVE</p>

        <h2>Our Mission</h2>

        <span>
          Our mission is to make fashion simple, accessible
          and enjoyable by bringing stylish collections
          together in one place.
        </span>

      </section>

      <section className="about-choose" data-aos="fade-up">

        <div className="about-section-heading">
          <p>WHY THREAD & FORM</p>
          <h2>Why Choose Us?</h2>
        </div>

        <div className="about-choose-list">

          <div className="about-choose-card">
            <h3>01</h3>
            <h4>Modern Fashion</h4>
            <p>Discover modern styles for every occasion.</p>
          </div>

          <div className="about-choose-card">
            <h3>02</h3>
            <h4>Quality Collection</h4>
            <p>Explore carefully selected fashion collections.</p>
          </div>

          <div className="about-choose-card">
            <h3>03</h3>
            <h4>Easy Shopping</h4>
            <p>Enjoy a simple and convenient shopping experience.</p>
          </div>

        </div>

      </section>




      <section className="about-cta">

        <h2>Find Your Style With Us</h2>

        <p>Explore our latest fashion collections.</p>

        <button data-aos="zoom-in" onClick={() => navigate('/shop')}>
          Explore Collection
        </button>

      </section>

    </main>
  )
}

export default About
