import React from 'react';
import { Trash2, Minus, Plus, ArrowLeft, ArrowRight, Tag, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import './Cart.scss';

const Cart = () => {
    const { cartItems, updateQuantity, removeFromCart, cartTotal } = useCart();

    const deliveryCost = 15.00;
    const freeDeliveryThreshold = 200.00;

    const subtotal = cartTotal;
    const total = subtotal + deliveryCost;
    const remainingForFreeDelivery = Math.max(0, freeDeliveryThreshold - subtotal);
    const progressPercentage = Math.min(100, (subtotal / freeDeliveryThreshold) * 100);



    return (
        <div className="cart-page">
            <div className="cart-hero">
                <div className="container">
                    <h1>Coș de cumpărături</h1>
                    <p>{cartItems.length} produs{cartItems.length !== 1 ? 'e' : ''} în coș</p>
                </div>
            </div>

            <div className="container cart-content">
                <div className="cart-grid">
                    {/* Cart Items List */}
                    <div className="cart-items-section">
                        {cartItems.length > 0 ? (
                            <div className="items-list">
                                {cartItems.map(item => {
                                    const product = item.product;
                                    const variant = item.variant;
                                    const price = variant ? variant.price : product.price;
                                    const image = product.image; // Or variant image if you had one
                                    const name = product.title + (variant ? ` (${variant.name})` : '');

                                    return (
                                        <div key={`${product.id}-${variant?.id || 'base'}`} className="cart-item-card">
                                            <div className="item-image">
                                                <img src={image} alt={name} />
                                            </div>
                                            <div className="item-details">
                                                <div className="item-header">
                                                    <div className="item-info">
                                                        <h3>{name}</h3>
                                                        <p className="category">Categorie: {product.category}</p>
                                                        {/* We assume inStock is true for now, or check product.inStock */}
                                                        <span className="stock-badge">În stoc</span>
                                                    </div>
                                                    <button className="remove-btn" onClick={() => removeFromCart(product.id, variant?.id)} aria-label="Sterge produs">
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>

                                                <div className="item-footer">
                                                    <div className="quantity-controls">
                                                        <button onClick={() => updateQuantity(product.id, item.quantity - 1, variant?.id)} disabled={item.quantity <= 1}>
                                                            <Minus size={16} />
                                                        </button>
                                                        <span className="qty-value">{item.quantity}</span>
                                                        <button onClick={() => updateQuantity(product.id, item.quantity + 1, variant?.id)}>
                                                            <Plus size={16} />
                                                        </button>
                                                    </div>
                                                    <div className="item-price">
                                                        <p className="total-price">{(price * item.quantity).toFixed(2)} RON</p>
                                                        <p className="unit-price">{price} RON / buc</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}

                                <Link to="/products" className="continue-shopping-btn">
                                    <ArrowLeft size={18} /> Continuă cumpărăturile
                                </Link>
                            </div>
                        ) : (
                            <div className="empty-cart">
                                <p>Coșul tău este gol.</p>
                                <Link to="/products" className="btn-primary">Vezi produse</Link>
                            </div>
                        )}
                    </div>

                    {/* Order Summary */}
                    {cartItems.length > 0 && (
                        <div className="order-summary-section">
                            <div className="summary-card">
                                <h2>Sumar comandă</h2>

                                <div className="promo-code">
                                    <div className="promo-label">
                                        <Tag size={16} /> <span>Ai un cod de reducere?</span>
                                    </div>
                                    <div className="promo-input-group">
                                        <input type="text" placeholder="Introdu codul" />
                                        <button>Aplică</button>
                                    </div>
                                </div>

                                <div className="separator"></div>

                                <div className="summary-rows">
                                    <div className="summary-row">
                                        <span>Subtotal ({cartItems.length} produse):</span>
                                        <span>{subtotal.toFixed(2)} RON</span>
                                    </div>
                                    <div className="summary-row">
                                        <span>Livrare:</span>
                                        <span>{deliveryCost.toFixed(2)} RON</span>
                                    </div>
                                </div>

                                <div className="free-shipping-progress">
                                    {remainingForFreeDelivery > 0 ? (
                                        <p>Adaugă produse de încă <strong>{remainingForFreeDelivery.toFixed(2)} RON</strong> pentru livrare gratuită!</p>
                                    ) : (
                                        <p className="success">Ai livrare gratuită!</p>
                                    )}
                                    <div className="progress-bar">
                                        <div className="progress-fill" style={{ width: `${progressPercentage}%` }}></div>
                                    </div>
                                </div>

                                <div className="separator"></div>

                                <div className="total-row">
                                    <span>Total:</span>
                                    <span className="total-amount">{total.toFixed(2)} RON</span>
                                </div>

                                <button className="checkout-btn">
                                    Finalizează comanda <ArrowRight size={20} />
                                </button>

                                <p className="vat-text">Prețurile includ TVA</p>

                                <div className="separator"></div>

                                <div className="trust-features">
                                    <div className="feature">
                                        <ShieldCheck size={18} className="icon-success" />
                                        <span>Plată securizată</span>
                                    </div>
                                    <div className="feature">
                                        <Truck size={18} className="icon-success" />
                                        <span>Livrare rapidă 24-48h</span>
                                    </div>
                                    <div className="feature">
                                        <RefreshCw size={18} className="icon-success" />
                                        <span>Retur gratuit 30 zile</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Cart;
