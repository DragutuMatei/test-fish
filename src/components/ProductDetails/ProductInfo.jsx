import React, { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import './ProductInfo.scss';

const ProductInfo = ({ product }) => {
    const [quantity, setQuantity] = useState(1);
    const { addToCart } = useCart();
    const { toggleWishlist, isInWishlist } = useWishlist();

    // Calculate final price
    const currentPrice = product.price;
    const oldPrice = product.oldPrice;

    const handleQuantityChange = (val) => {
        if (val < 1) return;
        setQuantity(val);
    };

    const handleAddToCart = () => {
        addToCart(product, quantity);
        // Optional: Reset quantity or show feedback
    };

    const isFavorite = isInWishlist(product.id);

    return (
        <div className="product-info">
            <h1 className="product-title">{product.title}</h1>

            <div className="product-meta">
                <div className="rating">
                    <span className="stars">{'★'.repeat(Math.round(product.rating))}</span>
                    <span className="count">({product.reviewsCount} review-uri)</span>
                </div>
                <div className="sku">Cod produs: {product.variants ? product.variants[0].sku : `PRD-${product.id}`}</div>
            </div>

            <div className="price-container">
                <span className="current-price">{currentPrice} RON</span>
                {oldPrice && <span className="old-price">{oldPrice} RON</span>}
            </div>

            {/* Benefits/Short Description */}
            <div className="benefits-section">
                {product.description && <p className="short-desc">{product.description}</p>}
                {product.benefits && (
                    <ul className="benefits-list">
                        {product.benefits.map((benefit, idx) => (
                            <li key={idx}>✓ {benefit}</li>
                        ))}
                    </ul>
                )}
            </div>

            {/* Stock Status */}
            <div className="stock-status">
                {product.inStock ? (
                    <span className="in-stock">In stoc</span>
                ) : (
                    <span className="out-of-stock">Stoc epuizat</span>
                )}
            </div>

            {/* Actions */}
            <div className="actions-container">
                <div className="quantity-selector">
                    <button onClick={() => handleQuantityChange(quantity - 1)}>-</button>
                    <input type="number" readOnly value={quantity} />
                    <button onClick={() => handleQuantityChange(quantity + 1)}>+</button>
                </div>
                <button
                    className="add-to-cart-btn"
                    onClick={handleAddToCart}
                >
                    Adaugă în coș
                </button>
                <button
                    className={`wishlist-btn ${isFavorite ? 'active' : ''}`}
                    title={isFavorite ? "Sterge de la favorite" : "Adaugă la favorite"}
                    onClick={() => toggleWishlist(product)}
                    style={{ color: isFavorite ? '#CCFF00' : 'inherit', borderColor: isFavorite ? '#CCFF00' : 'inherit' }}
                >
                    ♥
                </button>
            </div>

            <div className="delivery-info">
                <p>🚚 Livrare gratuită la comenzi peste 200 RON</p>
                <p>🛡️ Garanție 24 de luni</p>
                <p>🔄 Retur gratuit în 14 zile</p>
            </div>
        </div>
    );
};

export default ProductInfo;
