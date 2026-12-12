import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Search, X, ChevronRight } from "lucide-react";
import { Shopcontext } from "../context/ShopContext";
import "./SearchBar.css";

const SearchBar = () => {
    const [search, setSearch] = useState("");
    const [showSuggestions, setShowSuggestions] = useState(false);

    const { products = [] } = useContext(Shopcontext);
    const navigate = useNavigate();

    const searchText = search.trim().toLowerCase();

    const suggestions = searchText
        ? products.filter((product) => {
            return (
                product.name?.toLowerCase().includes(searchText) ||
                product.category?.toLowerCase().includes(searchText) ||
                product.subcategory?.toLowerCase().includes(searchText)
            );
        }).slice(0, 5)
        : [];

    const handleSearch = (e) => {
        e.preventDefault();

        const searchValue = search.trim();

        setShowSuggestions(false);

        if (searchValue) {
            navigate(`/shop?search=${encodeURIComponent(searchValue)}`);
        } else {
            navigate("/shop");
        }
    };

    const handleProductClick = (id) => {
        setShowSuggestions(false);
        setSearch("");
        navigate(`/products/${id}`);
    };

    const handleClear = () => {
        setSearch("");
        setShowSuggestions(false);
        navigate("/shop");
    };

    return (
        <div className="search-container">
            <form className="search-bar" onSubmit={handleSearch}>
                <input
                    type="text"
                    value={search}
                    placeholder="Search products"
                    aria-label="Search products"
                    autoComplete="off"
                    onChange={(e) => {
                        setSearch(e.target.value);
                        setShowSuggestions(true);
                    }}
                    onFocus={() => {
                        if (search.trim()) {
                            setShowSuggestions(true);
                        }
                    }}
                    onKeyDown={(e) => {
                        if (e.key === "Escape") {
                            setShowSuggestions(false);
                        }
                    }}
                />

                {search && (
                    <button
                        type="button"
                        className="search-clear"
                        aria-label="Clear search"
                        onClick={handleClear}
                    >
                        <X size={17} />
                    </button>
                )}

                <button type="submit" className="search-button" aria-label="Submit search">
                    <Search size={20} />
                </button>
            </form>

            {showSuggestions && searchText && (
                <div className="search-suggestions">
                    <div className="suggestion-list">
                        {suggestions.length > 0 ? (
                            suggestions.map((product) => (
                                <button
                                    type="button"
                                    className="suggestion-item"
                                    key={product.id}
                                    onClick={() => handleProductClick(product.id)}
                                >
                                    <img
                                        src={product.image}
                                        alt={product.name || "Product"}
                                    />

                                    <span className="suggestion-details">
                                        <span className="suggestion-name">
                                            {product.name}
                                        </span>
                                        <span className="suggestion-price">
                                            ₹{product.price}
                                        </span>
                                    </span>

                                    <ChevronRight
                                        className="suggestion-arrow"
                                        size={17}
                                    />
                                </button>
                            ))
                        ) : (
                            <p className="no-suggestions">
                                No products found
                            </p>
                        )}
                    </div>

                    <button
                        type="button"
                        className="view-all-results"
                        onClick={handleSearch}
                    >
                        View All Results
                        <ChevronRight size={16} />
                    </button>
                </div>
            )}
        </div>
    );
};

export default SearchBar;
