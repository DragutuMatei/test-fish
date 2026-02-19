import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.scss';

const Hero = () => {
    return (
        <section className="hero-section">
            <div className="hero-background">
                <div className="container hero-container">
                    <div className="hero-grid">
                        <div className="hero-content">
                            <span className="badge-promo">Promoție -30%</span>
                            <h1 className="hero-title">
                                Mulinete Premium <br /><span className="text-primary">Shimano & Daiwa</span>
                            </h1>
                            <p className="hero-description">
                                Colecție exclusivă de mulinete de la cei mai mari producători mondiali. Calitate superioară, prețuri imbatabile.
                            </p>
                            <div className="hero-buttons">
                                <Link to="/products" className="btn btn-primary">
                                    Descoperă ofertele
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right icon">
                                        <path d="M5 12h14"></path>
                                        <path d="m12 5 7 7-7 7"></path>
                                    </svg>
                                </Link>
                                <Link to="/products" className="btn btn-outline">
                                    Vezi toate produsele
                                </Link>
                            </div>
                            <div className="hero-features">
                                <div className="feature-item">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield icon-primary">
                                        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path>
                                    </svg>
                                    <span>Garanție oficială</span>
                                </div>
                                <div className="feature-item">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-truck icon-primary">
                                        <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"></path>
                                        <path d="M15 18H9"></path>
                                        <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"></path>
                                        <circle cx="17" cy="18" r="2"></circle>
                                        <circle cx="7" cy="18" r="2"></circle>
                                    </svg>
                                    <span>Livrare 24-48h</span>
                                </div>
                                <div className="feature-item">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-rotate-ccw icon-primary">
                                        <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path>
                                        <path d="M3 3v5h5"></path>
                                    </svg>
                                    <span>Retur 30 zile</span>
                                </div>
                            </div>
                        </div>
                        <div className="hero-media">
                            <div className="media-wrapper">
                                <img src="https://images.unsplash.com/photo-1575296237390-cc262fe81f4d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXNoaW5nJTIwcmVlbCUyMGNsb3NldXB8ZW58MXx8fHwxNzY5MzA2OTY1fDA&ixlib=rb-4.1.0&q=80&w=1080" alt="Mulinete Premium" className="hero-image" />
                                <div className="media-overlay"></div>
                            </div>
                            <div className="floating-card">
                                <div className="card-content">
                                    <div className="icons-row">
                                        <div className="icon-circle icon-fishing">🎣</div>
                                        <div className="icon-circle icon-gear">⚙️</div>
                                        <div className="icon-circle icon-fish">🐟</div>
                                    </div>
                                    <div className="text-content">
                                        <p className="card-number">500+</p>
                                        <p className="card-label">Produse premium</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Carousel Controls */}
                    <div className="carousel-controls">
                        <button className="control-btn" aria-label="Previous slide">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-left">
                                <path d="m15 18-6-6 6-6"></path>
                            </svg>
                        </button>
                        <div className="carousel-dots">
                            <button className="dot" aria-label="Go to slide 1"></button>
                            <button className="dot active" aria-label="Go to slide 2"></button>
                            <button className="dot" aria-label="Go to slide 3"></button>
                            <button className="dot" aria-label="Go to slide 4"></button>
                            <button className="dot" aria-label="Go to slide 5"></button>
                        </div>
                        <button className="control-btn" aria-label="Next slide">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right">
                                <path d="m9 18 6-6-6-6"></path>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
