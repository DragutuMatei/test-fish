import React from 'react';
import { Heart, ShoppingCart, Trash2, Info } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';
import './Wishlist.scss';

const Wishlist = () => {
    const { wishlistItems, removeFromWishlist } = useWishlist();
    const { addToCart: addToCartContext } = useCart();

    const handleAddToCart = (item) => {
        addToCartContext(item);
        // Optional: show feedback or remove from wishlist?
        // Let's keep it in wishlist for now, or remove it?
        // specific user request didn't specify. Standard behavior varies.
        // Let's just add to cart.
    };

    return (
        <div className="wishlist-page">
            <div className="wishlist-hero">
                <div className="hero-background">
                    <div className="blur-circle circle-1"></div>
                    <div className="blur-circle circle-2"></div>
                </div>
                <div className="container relative z-10">
                    <div className="hero-content">
                        <div className="icon-wrapper">
                            <Heart className="icon" />
                        </div>
                        <h1 className="title">Produsele tale favorite</h1>
                    </div>
                    <p className="subtitle">Ai salvat {wishlistItems.length} produs{wishlistItems.length !== 1 ? 'e' : ''}</p>
                </div>
                <div className="hero-clip"></div>
            </div>

            <div className="container wishlist-content">
                {wishlistItems.length > 0 ? (
                    <div className="wishlist-grid">
                        {wishlistItems.map(item => (
                            <div key={item.id} className="wishlist-card group">
                                <div className="card-image">
                                    <img src={item.image} alt={item.name} />
                                    {item.discount && (
                                        <span className="discount-badge">{item.discount}</span>
                                    )}
                                    <button
                                        className="delete-btn"
                                        onClick={() => removeFromWishlist(item.id)}
                                        aria-label="Șterge de la favorite"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                                <div className="card-details">
                                    <h3 className="product-name">
                                        <Link to={`/product/${item.id}`}>{item.name}</Link>
                                    </h3>
                                    <p className="product-description">{item.description}</p>

                                    <div className="card-footer">
                                        <div className="price-container">
                                            <span className="current-price">{item.price} RON</span>
                                            {item.oldPrice && (
                                                <span className="old-price">{item.oldPrice} RON</span>
                                            )}
                                        </div>
                                        <button
                                            className="add-to-cart-btn"
                                            onClick={() => handleAddToCart(item)}
                                        >
                                            <ShoppingCart size={16} />
                                            Adaugă în coș
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="empty-wishlist">
                        <Heart size={64} className="empty-icon" />
                        <h2>Lista ta de favorite este goală</h2>
                        <p>Explorează produsele noastre și salvează-le pe cele care îți plac.</p>
                        <Link to="/products" className="btn-primary">Vezi produse</Link>
                    </div>
                )}

                <div className="info-section">
                    <div className="info-content">
                        <div className="info-icon">
                            <Info size={24} />
                        </div>
                        <div className="info-text">
                            <h3>Despre produsele favorite</h3>
                            <p>Produsele tale favorite sunt salvate local în browser-ul tău și vor rămâne aici chiar dacă nu ai un cont. Pentru a sincroniza favoritele pe toate dispozitivele tale, creează un cont gratuit.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Wishlist;
