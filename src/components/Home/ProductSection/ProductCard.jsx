import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../../context/CartContext';
import { useWishlist } from '../../../context/WishlistContext';
import './ProductCard.scss';

const ProductCard = ({ product, viewMode = 'grid' }) => {
    const { title, price, oldPrice, image, badges, rating, reviewsCount, description } = product;
    const { addToCart } = useCart();
    const { toggleWishlist, isInWishlist } = useWishlist();

    const handleAddToCart = (e) => {
        e.preventDefault();
        e.stopPropagation();
        addToCart(product);
        // Optional: Toast notification
    };

    const handleToggleWishlist = (e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleWishlist(product);
    };

    const isFavorite = isInWishlist(product.id);

    return (
        <div className={`product-card ${viewMode === 'list' ? 'list-view-card' : ''}`}>
            <div className="image-container">
                <Link to={`/product/${product.id}`} className="product-image-link">
                    <img src={image} alt={title} className="product-image" />
                </Link>
                {badges && badges.length > 0 && (
                    <div className="badges-container">
                        {badges.map((badge, index) => (
                            <span key={index} className={`badge ${badge.type}`}>
                                {badge.text}
                            </span>
                        ))}
                    </div>
                )}
                <button
                    className={`favorite-btn ${isFavorite ? 'active' : ''}`}
                    aria-label="Adaugă la favorite"
                    onClick={handleToggleWishlist}
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill={isFavorite ? "currentColor" : "none"}
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-heart"
                        style={{ color: isFavorite ? '#CCFF00' : 'inherit' }}
                    >
                        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
                    </svg>
                </button>
            </div>
            <div className="card-content">
                <div className="content-top">
                    <Link to={`/product/${product.id}`} className="product-title-link">
                        <h3 className="product-title">{title}</h3>
                    </Link>
                    <div className="rating-container">
                        <div className="stars">
                            {[...Array(5)].map((_, i) => (
                                <svg key={i} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`lucide lucide-star star-icon ${i < Math.floor(rating) ? 'filled' : ''}`}>
                                    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path>
                                </svg>
                            ))}
                        </div>
                        <span className="reviews-count">({reviewsCount})</span>
                    </div>
                    {viewMode === 'list' && description && (
                        <p className="product-description text-sm text-muted-foreground mt-2 line-clamp-2 d-none d-md-block">
                            {description}
                        </p>
                    )}
                </div>

                <div className="price-action-container">
                    <div className="price-container">
                        <span className="current-price">{price} RON</span>
                        {oldPrice && <span className="old-price">{oldPrice} RON</span>}
                    </div>
                    <button
                        className="add-to-cart-btn"
                        onClick={handleAddToCart}
                    >
                        Adaugă în coș
                    </button>
                    {/* Add verify for list view specific buttons if needed */}
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
