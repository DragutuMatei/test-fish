import React from 'react';
import Hero from '../../components/Home/Hero/Hero';
import Partners from '../../components/Home/Partners/Partners';
import CategoryGrid from '../../components/Home/CategoryGrid/CategoryGrid';
import ProductSection from '../../components/Home/ProductSection/ProductSection';
import SpecialOffers from '../../components/Home/SpecialOffers/SpecialOffers';
import Features from '../../components/Home/Features/Features';
import Stats from '../../components/Home/Stats/Stats';

const recommendedProducts = [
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
        title: "Lanseta Feeder Competition 3.9m",
        price: "599.00",
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800",
        rating: 4.5,
        reviewsCount: 156,
        badges: []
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
    }
];

const Home = () => {
    return (
        <div className="home-page">
            <Hero />
            <Partners />
            <CategoryGrid />
            <ProductSection
                title="Produse Recomandate"
                subtitle="Selecția noastră de produse premium"
                products={recommendedProducts}
            />
            <SpecialOffers />
            <Features />
            <Stats />
        </div>
    );
};


export default Home;
