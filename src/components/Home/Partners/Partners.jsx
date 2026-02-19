import React from 'react';
import './Partners.scss';

const Partners = () => {
    // Repeated logos as in HTML
    const brands = [
        "Shimano", "Daiwa", "Abu Garcia", "Penn", "Rapala", "Berkley", "Fox", "Cormoran",
        "Shimano", "Daiwa", "Abu Garcia", "Penn", "Rapala", "Berkley", "Fox", "Cormoran"
    ];

    return (
        <section className="partners-section">
            <div className="container">
                <p className="section-title">Parteneri de încredere</p>
            </div>
            <div className="partners-container">
                <div className="fade-overlay left"></div>
                <div className="fade-overlay right"></div>
                <div className="scroll-track">
                    {brands.map((brand, index) => (
                        <div key={index} className="partner-logo">
                            <span className="brand-text">{brand}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Partners;
