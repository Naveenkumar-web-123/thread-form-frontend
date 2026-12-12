import React, { useContext, useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";

import { Shopcontext } from "../context/ShopContext";
import ProductCard from "../components/ProductCard";
import "./Shop.css";
import Footer from "../components/Footer";
import { Loading } from "./Loading";

const Shop = () => {

    const { products, loading, error } = useContext(Shopcontext);

    const [searchParams] = useSearchParams();

    const searchQuery = searchParams.get("search") || "";

    const [category, setCategory] = useState("all");
    const [sort, setSort] = useState("default");

    // Reset category when search changes
    useEffect(() => {
        setCategory("all");
    }, [searchQuery]);


    // Category Filter
    const filteredProducts = products.filter((product) => {

        const matchesCategory =
            category === "all" ||
            product.category?.toLowerCase() === category.toLowerCase();

        const searchText = searchQuery.toLowerCase().trim();

        const matchesSearch =
            !searchText ||
            product.name?.toLowerCase().includes(searchText) ||
            product.category?.toLowerCase().includes(searchText) ||
            product.subcategory?.toLowerCase().includes(searchText) ||
            product.type?.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;

    });


    // Sort Products
    const sortProducts = [...filteredProducts].sort((a, b) => {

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

            <main className="shop-page">

                <section className="shop-heading" data-aos="fade-down">

                    <p>OUR COLLECTION</p>

                    <h1>
                        {searchQuery ? `Search Results` : "Shop All Products"}
                    </h1>

                    <span>
                        {searchQuery
                            ? `Results for "${searchQuery}"`
                            : "Discover our latest styles and everyday essentials."
                        }
                    </span>

                </section>


                {loading ? (

                    <strong className="loading-1">
                        <Loading />
                    </strong>

                ) : error ? (

                    <p className="shop-error">{error}</p>

                ) : (

                    <>

                        <section className="shop-toolbar">

                            <div className="shop-result">

                                <span>
                                    {sortProducts.length} Products
                                </span>

                            </div>


                            <div className="shop-filter" data-aos="fade-right">

                                <select
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                >

                                    <option value="all">All Categories</option>
                                    <option value="men">Men</option>
                                    <option value="women">Women</option>
                                    <option value="accessories">Accessories</option>
                                    <option value="footwear">Footwear</option>

                                </select>


                                <select
                                    value={sort}
                                    onChange={(e) => setSort(e.target.value)}
                                >

                                    <option value="default">Sort By</option>
                                    <option value="low-high">Price: Low to High</option>
                                    <option value="high-low">High to Low</option>
                                    <option value="rating">Highest Rated</option>

                                </select>

                            </div>

                        </section>


                        <section className="shop-products">

                            {sortProducts.length > 0 ? (

                                sortProducts.map((product) => (

                                    <ProductCard
                                        key={product.id}
                                        product={product}
                                        data-aos="fade-up"
                                    />

                                ))

                            ) : (

                                <p>No Products Found</p>

                            )}

                        </section>

                    </>

                )}

            </main>

            <Footer />

        </div>

    );
};

export default Shop;