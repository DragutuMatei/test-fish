import React from 'react';
import './ProductsHero.scss';

const ProductsHero = () => {
    return (
        <div className="products-hero">
            <div className="hero-background">
                <div className="glow glow-top-right"></div>
                <div className="glow glow-bottom-left"></div>
            </div>
            <div className="container relative z-10">
                <h1 className="hero-title animate-slide-in-left">Toate Produsele</h1>
                <p className="hero-subtitle animate-slide-in-left delay-100">
                    Descoperă produse de pescuit de calitate superioară
                </p>
            </div>
            <div className="hero-clip-bottom"></div>
        </div>
    );
};

export default ProductsHero;
