import React from 'react';
import './Stats.scss';

const Stats = () => {
    return (
        <section className="stats-section container">
            <div className="stats-grid">
                <div className="stat-item">
                    <p className="stat-value">500+</p>
                    <p className="stat-label">Produse</p>
                </div>
                <div className="stat-item">
                    <p className="stat-value">10k+</p>
                    <p className="stat-label">Clienți mulțumiți</p>
                </div>
                <div className="stat-item">
                    <p className="stat-value">24/48h</p>
                    <p className="stat-label">Livrare rapidă</p>
                </div>
                <div className="stat-item">
                    <p className="stat-value">4.8/5</p>
                    <p className="stat-label">Rating clienți</p>
                </div>
            </div>
        </section>
    );
};

export default Stats;
