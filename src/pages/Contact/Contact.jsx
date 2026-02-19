import React from 'react';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import './Contact.scss';

const Contact = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission logic here
        alert('Mesajul a fost trimis!');
    };

    return (
        <div className="contact-page">
            <div className="contact-hero">
                <div className="container">
                    <div className="hero-content">
                        <h1>Suntem Aici Pentru Tine</h1>
                        <p>Ai intrebari despre produsele noastre? Echipa noastra de specialisti este gata sa te ajute!</p>
                    </div>
                </div>
            </div>

            <div className="container contact-content">
                <div className="contact-grid">
                    {/* Contact Form */}
                    <div className="contact-form-section">
                        <div className="card">
                            <h2>Trimite-ne un Mesaj</h2>
                            <p className="subtitle">Completeaza formularul de mai jos si vom reveni cu un raspuns in cel mai scurt timp posibil.</p>

                            <form onSubmit={handleSubmit}>
                                <div className="form-group-row">
                                    <div className="form-group">
                                        <label htmlFor="name">Nume complet *</label>
                                        <input type="text" id="name" placeholder="Ion Popescu" required />
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="email">Email *</label>
                                        <input type="email" id="email" placeholder="email@exemplu.ro" required />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label htmlFor="subject">Subiect</label>
                                    <input type="text" id="subject" placeholder="Despre ce doresti sa discutam?" />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="message">Mesaj *</label>
                                    <textarea id="message" rows="5" placeholder="Scrie mesajul tau aici..." required></textarea>
                                </div>
                                <button type="submit" className="submit-btn">
                                    <Send size={18} /> Trimite Mesaj
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Contact Info */}
                    <div className="contact-info-section">
                        {/* Info Card */}
                        <div className="card info-card">
                            <h3>Informatii Contact</h3>
                            <div className="info-list">
                                <div className="info-item">
                                    <div className="icon"><MapPin size={20} /></div>
                                    <div>
                                        <h4>Adresa</h4>
                                        <p>Strada Pescuitului Nr. 10,<br />Bucuresti, Sector 1</p>
                                    </div>
                                </div>
                                <div className="info-item">
                                    <div className="icon"><Phone size={20} /></div>
                                    <div>
                                        <h4>Telefon</h4>
                                        <p><a href="tel:+40700000000">+40 700 000 000</a></p>
                                        <p className="sub-text">Luni - Vineri: 09:00 - 18:00</p>
                                    </div>
                                </div>
                                <div className="info-item">
                                    <div className="icon"><Mail size={20} /></div>
                                    <div>
                                        <h4>Email</h4>
                                        <p><a href="mailto:contact@fishingstore.ro">contact@fishingstore.ro</a></p>
                                    </div>
                                </div>
                            </div>

                            <div className="business-hours">
                                <h4>Program Magazin</h4>
                                <ul>
                                    <li><span>Luni - Vineri:</span> <span>09:00 - 18:00</span></li>
                                    <li><span>Sambata:</span> <span>10:00 - 14:00</span></li>
                                    <li><span>Duminica:</span> <span>Inchis</span></li>
                                </ul>
                            </div>
                        </div>

                        {/* Map */}
                        <div className="card map-card">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d182348.6798031406!2d26.0128616!3d44.4377401!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40b1f93abf3cad4f%3A0ac0d6d67f73253!2sBucharest!5e0!3m2!1sen!2sro!4v1707839200000!5m2!1sen!2sro"
                                width="100%"
                                height="250"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Map"
                            ></iframe>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
