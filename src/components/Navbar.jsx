import * as React from "react";
import "./Navbar.css";
import { NavLink, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import {
  Search,
  Heart,
  UserRound,
  ShoppingCart,
  X,
  ChevronDown,
  ChevronRight,
  ChevronsRight,
  Menu,
} from "lucide-react";
import SearchBar from "./SearchBar";

function Navbar() {
  const [shopopen, setshopopen] = useState(false);
  const [searchopen, setsearchopen] = useState(false);
  const [menuopen, setmenuopen] = useState(false);

  const location = useLocation();

  useEffect(() => {
    setshopopen(false);
    setmenuopen(false);
    setsearchopen(false);
  }, [location.pathname]);

  const [showNavbar, setShowNavbar] = useState(true);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < 50) {
        setShowNavbar(true);
      } else if (currentScrollY > lastScrollY) {
        setShowNavbar(false);
      } else {
        setShowNavbar(true);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navigate = useNavigate();

  const handleAccountClick = () => {
    const loggedInUser = localStorage.getItem("loggedInUser");

    if (loggedInUser) {
      navigate("/my-account");
    } else {
      navigate("/account");
    }
  };
  return (
    <header className={showNavbar ? "navbar-visible" : "navbar-hidden"}>
      <div className="header-top">
        <h5>Free shipping on orders over 8999 | Style Your Everyday</h5>
      </div>

      <div className="navbar-main">
        <div className="navbar-logo">
          <h1>THREAD & FORM</h1>
          <p>WEAR YOUR STORY</p>
        </div>

        <nav className="navbar-link">
          <NavLink to="/">Home</NavLink>

          <div className="shop-menu">
            <NavLink
              to="/shop"
              onMouseEnter={() => setshopopen(true)}
              onClick={() => setshopopen(!shopopen)}
            >
              <button type="button">
                Shop <ChevronDown size={14} />
              </button>
            </NavLink>

            {shopopen && (
              <div className="shop-dropdown">
                <NavLink to="/men">
                  Men
                  <ChevronsRight size={16} color="#418b41" />
                </NavLink>

                <NavLink to="/women">
                  Women
                  <ChevronsRight size={16} color="#418b41" />
                </NavLink>

                <NavLink to="/footwear">
                  Footwear
                  <ChevronsRight size={16} color="#418b41" />
                </NavLink>

                <NavLink to="/acc">
                  Accessories
                  <ChevronsRight size={16} color="#418b41" />
                </NavLink>
              </div>
            )}
          </div>

          <NavLink to="/men">Men</NavLink>

          <NavLink to="/women">Women</NavLink>

          <NavLink to="/acc">Accessories</NavLink>

          <NavLink to="/about">About</NavLink>

          <div>
            {searchopen ? (
              <button
                type="button"
                onClick={() => setsearchopen(false)}
                className="search-close"
              >
                <X color="#1c551c" size={20} />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setsearchopen(true)}
                className="search-icon-btn"
              >
                <Search color="#1d491d" strokeWidth={1.25} size={21} />
              </button>
            )}

            {searchopen && (
              <div className="search-box">
                <SearchBar />
              </div>
            )}

            <NavLink to="/like">
              <Heart size={22} color="#224b22" strokeWidth={1.25} />
            </NavLink>

            <button
              type="button"
              onClick={handleAccountClick}
              className="account-icon-btn"
            >
              <UserRound size={22} color="#deeede" strokeWidth={1.50} />
            </button>

            <NavLink to="/cart">
              <ShoppingCart size={22} color="#1d491d" strokeWidth={1.25} />
            </NavLink>
          </div>
        </nav>

        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setmenuopen(true)}
        >
          <Menu size={25} />
        </button>
      </div>

      <div className="mobile-search">
        <SearchBar />
      </div>

      {menuopen && (
        <>
          <div
            className="mobile-overlay"
            onClick={() => setmenuopen(false)}
          ></div>

          <div className="mobile-side-menu">
            <div className="mobile-menu-header">
              <div className="navbar-logo">
                <h1>THREAD & FORM</h1>
                <p>WEAR YOUR STORY</p>
              </div>

              <button
                type="button"
                className="mobile-close-btn"
                onClick={() => setmenuopen(false)}
              >
                <X size={25} />
              </button>
            </div>

            <div className="mobile-menu-links">
              <NavLink to="/">Home</NavLink>

              <div className="mobile-shop">
                <button type="button" onClick={() => setshopopen(!shopopen)}>
                  Shop
                  <ChevronRight
                    size={18}
                    className={shopopen ? "rotate-icon" : ""}
                  />
                </button>

                {shopopen && (
                  <div className="mobile-shop-dropdown">
                    <NavLink to="/shop">Shop</NavLink>

                    <NavLink to="/men">Men</NavLink>

                    <NavLink to="/women">Women</NavLink>

                    <NavLink to="/footwear">Footwear</NavLink>

                    <NavLink to="/acc">Accessories</NavLink>
                  </div>
                )}
              </div>

              <NavLink to="/men">Men</NavLink>

              <NavLink to="/women">Women</NavLink>

              <NavLink to="/acc">Accessories</NavLink>

              <NavLink to="/about">About</NavLink>
            </div>

            <div className="mobile-account-links">
              <NavLink to="/like">
                <Heart size={19} />
                Wishlist
              </NavLink>

              <button
                type="button"
                onClick={handleAccountClick}
                className="mobile-account-btn"
              >
                <UserRound size={19} />
                Account
              </button>
              
              <NavLink to="/cart">
                <ShoppingCart size={19} />
                Cart
              </NavLink>
            </div>
          </div>
        </>
      )}
    </header>
  );
}

export default Navbar;
