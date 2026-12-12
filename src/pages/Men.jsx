import React, { useContext, useState } from "react";
import { Shopcontext } from "../context/ShopContext";
import ProductCard from "../components/ProductCard";
import "../pages/Men.css";
import { Loading } from "./Loading";

const Men = () => {
  const { products, loading, error } = useContext(Shopcontext);

  const [subcategory, setSubcategory] = useState("all");
  const [sort, setSort] = useState("default");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const menProducts = products.filter((item) => item.category === "men");

  const categories = [
    ...new Set(menProducts.map((product) => product.subcategory)),
  ];

  const filteredProducts = menProducts.filter((product) => {
    const categoryMatch =
      subcategory === "all" || product.subcategory === subcategory;

    const minPriceMatch = minPrice === "" || product.price >= Number(minPrice);

    const maxPriceMatch = maxPrice === "" || product.price <= Number(maxPrice);

    return categoryMatch && minPriceMatch && maxPriceMatch;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sort === "low-high") {
      return a.price - b.price;
    }

    if (sort === "high-low") {
      return b.price - a.price;
    }

    if (sort === "rating") {
      return b.rating - a.rating;
    }

    return 0;
  });

  return (
    <div>
      <main className="men-page">
        <section className="men-heading">
          <p>EXPLORE MEN'S COLLECTION</p>
          <h1>Men's Fashion</h1>
          <span>Discover modern styles for every occasion.</span>
        </section>

        <section className="men-banner" data-aos="fade-up">
          <div className="men-banner-content">
            <p>NEW SEASON COLLECTION</p>
            <h2>Redefine Your Style</h2>
            <span>
              Discover timeless essentials and modern styles crafted for
              everyday confidence
            </span>
            <button>Explore Collection</button>
          </div>
        </section>

        {loading ? (
  
        <strong className="loading-1"><Loading/></strong>
        ) : error ? (
          <p className="men-error">{error}</p>
        ) : (
          <>
            <section className="men-categories" data-aos="fade-down">
              <div className="men-categories-heading">
                <p>FIND YOUR STYLE</p>
                <h2>Shop By Category</h2>
              </div>

              <div className="men-category-list">
                <button
                  className={subcategory === "all" ? "active" : ""}
                  onClick={() => setSubcategory("all")}
                >
                  All
                </button>

                {categories.map((item) => (
                  <button
                    key={item}
                    className={subcategory === item ? "active" : ""}
                    onClick={() => setSubcategory(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </section>

            <section className="men-toolbar">
              <p>{sortedProducts.length} Products</p>

              <div className="men-price-filter">
                <input
                  type="number"
                  placeholder="Min Price"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                />

                <input
                  type="number"
                  placeholder="Max Price"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                />
              </div>

              <div>
                <select
                  value={subcategory}
                  onChange={(e) => setSubcategory(e.target.value)}
                >
                  <option value="all">All Categories</option>

                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>

                <select value={sort} onChange={(e) => setSort(e.target.value)}>
                  <option value="default">Sort By</option>
                  <option value="low-high">Price: Low to High</option>
                  <option value="high-low">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </section>

            <section className="men-products" data-aos="fade-up">
              {sortedProducts.length > 0 ? (
                sortedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))
              ) : (
                <div className="men-empty">
                  <h2>No Products Found</h2>

                  <p>Sorry, no products match your selected filters.</p>

                  <button
                    onClick={() => {
                      setSubcategory("all");
                      setMinPrice("");
                      setMaxPrice("");
                      setSort("default");
                    }}
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </section>
          </>
        )}
      </main>
    </div>
  );
};

export default Men;
