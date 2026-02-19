import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from './ProductCard';
import './ProductSection.scss';

const ProductSection = ({ title, subtitle, products }) => {
    return (
        <section className="product-section">
            <div className="container">
                <div className="section-header">
                    <div className="header-text">
                        <h2 className="section-title">{title}</h2>
                        <p className="section-subtitle">{subtitle}</p>
                    </div>
                    <Link to="/products" className="view-all-btn d-md-flex hidden">
                        Vezi toate
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right icon">
                            <path d="M5 12h14"></path>
                            <path d="m12 5 7 7-7 7"></path>
                        </svg>
                    </Link>
                </div>
                <div className="products-grid">
                    {products.map((product, index) => (
                        <ProductCard key={index} product={product} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProductSection;
