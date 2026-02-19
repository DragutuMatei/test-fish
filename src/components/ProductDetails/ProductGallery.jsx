import React, { useState } from 'react';
import './ProductGallery.scss';

const ProductGallery = ({ images, badges }) => {
    const [selectedImage, setSelectedImage] = useState(images[0]);

    return (
        <div className="product-gallery">
            <div className="main-image-container">
                <img src={selectedImage} alt="Product view" className="main-image" />
                {badges && badges.length > 0 && (
                    <div className="badge-container">
                        {badges.map((badge, index) => (
                            <span key={index} className={`badge ${badge.type}`}>
                                {badge.text}
                            </span>
                        ))}
                    </div>
                )}
            </div>
            <div className="thumbnails-grid">
                {images.map((img, index) => (
                    <button
                        key={index}
                        className={`thumbnail-btn ${selectedImage === img ? 'active' : ''}`}
                        onClick={() => setSelectedImage(img)}
                    >
                        <img src={img} alt={`Thumbnail ${index + 1}`} />
                    </button>
                ))}
            </div>
        </div>
    );
};

export default ProductGallery;
