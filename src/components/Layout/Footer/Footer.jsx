import React from 'react';
import './Footer.scss';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    {/* Brand Section */}
                    <div className="footer-column brand-col">
                        <div className="footer-logo">
                            <div className="logo-icon">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M10 76.5C22.0246 77.1432 ..."></path>
                                    {/* Simplified logo or just text if SVG is too complex for repeated use, but keeping consistent */}
                                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                                </svg>
                            </div>
                            <h3>FishingShop</h3>
                        </div>
                        <p className="footer-desc">Magazinul tău de încredere pentru echipament profesional de pescuit. Calitate garantată și prețuri competitive.</p>
                        <div className="social-links">
                            <a href="#" aria-label="Facebook"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-facebook"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg></a>
                            <a href="#" aria-label="Instagram"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></svg></a>
                            <a href="#" aria-label="YouTube"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-youtube"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"></path><path d="m10 15 5-3-5-3z"></path></svg></a>
                        </div>
                    </div>

                    {/* Useful Links */}
                    <div className="footer-column">
                        <h4>Link-uri Utile</h4>
                        <ul className="footer-links">
                            <li><button>Despre noi</button></li>
                            <li><button>Categorii produse</button></li>
                            <li><a href="#">Oferte speciale</a></li>
                            <li><a href="#">Blog pescuit</a></li>
                            <li><button>Contact</button></li>
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div className="footer-column">
                        <h4>Servicii Clienți</h4>
                        <ul className="footer-links">
                            <li><a href="#">Cum comand?</a></li>
                            <li><a href="#">Livrare și plată</a></li>
                            <li><a href="#">Returnări</a></li>
                            <li><a href="#">Garanție produse</a></li>
                            <li><a href="#">Termeni și condiții</a></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="footer-column contact-col">
                        <h4>Contact</h4>
                        <ul className="contact-list">
                            <li>
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg>
                                <span>Str. Pescărușului nr. 123<br />București, România</span>
                            </li>
                            <li>
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                                <a href="tel:0720123456">0720 123 456</a>
                            </li>
                            <li>
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>
                                <a href="mailto:contact@fishingshop.ro">contact@fishingshop.ro</a>
                            </li>
                        </ul>
                        <div className="work-schedule">
                            <p><strong>Program:</strong></p>
                            <p>Luni - Vineri: 9:00 - 18:00</p>
                            <p>Sâmbătă: 10:00 - 14:00</p>
                        </div>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="footer-bottom">
                    <div className="payment-methods">
                        <p>Metode de plată acceptate:</p>
                        <div className="methods-list">
                            <span className="badge">💳 Card Bancar</span>
                            <span className="badge">🏦 Transfer Bancar</span>
                            <span className="badge">📦 Ramburs</span>
                        </div>
                    </div>
                    <div className="copyright-row">
                        <p>© 2026 FishingShop. Toate drepturile rezervate.</p>
                        <div className="legal-links">
                            <a href="#">Politica de confidențialitate</a>
                            <span>•</span>
                            <a href="#">Cookies</a>
                            <span>•</span>
                            <a href="#">GDPR</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
