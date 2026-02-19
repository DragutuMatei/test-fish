import React, { useState } from 'react';
import './ProductTabs.scss';

const ProductTabs = ({ product }) => {
    const [activeTab, setActiveTab] = useState('descriere');

    return (
        <div className="product-tabs">
            <div className="tabs-header">
                <button
                    className={`tab-btn ${activeTab === 'descriere' ? 'active' : ''}`}
                    onClick={() => setActiveTab('descriere')}
                >
                    Descriere
                </button>
                <button
                    className={`tab-btn ${activeTab === 'specificatii' ? 'active' : ''}`}
                    onClick={() => setActiveTab('specificatii')}
                >
                    Specificații
                </button>
                <button
                    className={`tab-btn ${activeTab === 'review' ? 'active' : ''}`}
                    onClick={() => setActiveTab('review')}
                >
                    Review-uri ({product.reviewsCount})
                </button>
            </div>

            <div className="tab-content">
                {activeTab === 'descriere' && (
                    <div className="description-content">
                        <p>{product.description}</p>
                        {/* Static content for demo purposes based on HTML structure */}
                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                        </p>
                    </div>
                )}

                {activeTab === 'specificatii' && (
                    <div className="specs-content">
                        {product.specs ? (
                            <table className="specs-table">
                                <tbody>
                                    {product.specs.map((spec, index) => (
                                        <tr key={index}>
                                            <td className="spec-label">{spec.label}</td>
                                            <td className="spec-value">{spec.value}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : (
                            <p>Nu există specificații disponibile pentru acest produs.</p>
                        )}
                    </div>
                )}

                {activeTab === 'review' && (
                    <div className="reviews-content">
                        {product.reviews && product.reviews.length > 0 ? (
                            <div className="reviews-list">
                                {product.reviews.map((review) => (
                                    <div key={review.id} className="review-item">
                                        <div className="review-header">
                                            <span className="user-name">{review.user}</span>
                                            <span className="review-date">{review.date}</span>
                                        </div>
                                        <div className="review-rating">
                                            {'★'.repeat(review.rating)}
                                            <span className="empty-stars">{'★'.repeat(5 - review.rating)}</span>
                                        </div>
                                        <p className="review-comment">{review.comment}</p>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p>Momentan nu există review-uri. Fii primul care scrie un review!</p>
                        )}

                        <button className="write-review-btn">Scrie un review</button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductTabs;
