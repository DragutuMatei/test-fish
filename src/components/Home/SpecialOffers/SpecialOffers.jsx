import React from 'react';
import ProductCard from '../ProductSection/ProductCard';
import './SpecialOffers.scss';

const specialOffersData = [
    {
        title: "Lanseta Telescopică Carbon Pro 3.6m",
        price: "349.99",
        oldPrice: "449.99",
        image: "https://images.unsplash.com/photo-1544552866-d3ed42536cfd?w=800",
        rating: 5,
        reviewsCount: 127,
        badges: [{ text: "-22%", type: "discount" }]
    },
    {
        title: "Mulineta Spinning Pro 3000",
        price: "279.99",
        oldPrice: "349.99",
        image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800",
        rating: 5,
        reviewsCount: 203,
        badges: [{ text: "-20%", type: "discount" }]
    },
    {
        title: "Set Momeli Artificiale 20 buc",
        price: "129.99",
        oldPrice: "179.99",
        image: "https://images.unsplash.com/photo-1504851149312-7a075b496cc7?w=800",
        rating: 4.8,
        reviewsCount: 267,
        badges: [{ text: "-28%", type: "discount" }]
    },
    {
        title: "Scaun Pescuit Confort Plus",
        price: "249.00",
        oldPrice: "299.00",
        image: "https://images.unsplash.com/photo-1504851149312-7a075b496cc7?w=800", // Using placeholder image as specific one might vary
        rating: 4.5,
        reviewsCount: 189,
        badges: [{ text: "-17%", type: "discount" }]
    }
];

const SpecialOffers = () => {
    return (
        <section className="special-offers-section container">
            <div className="section-header">
                <span className="badge">Oferte speciale</span>
                <h2>Reduceri Active</h2>
                <p>Prinde ofertele înainte să expire</p>
            </div>
            <div className="products-grid">
                {specialOffersData.map((product, index) => (
                    <ProductCard key={index} product={product} />
                ))}
            </div>
        </section>
    );
};

export default SpecialOffers;
