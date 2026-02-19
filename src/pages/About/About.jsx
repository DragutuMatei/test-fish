import React from 'react';
import './About.scss';

const About = () => {
    return (
        <div className="about-page">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="container mx-auto px-4 relative z-10">
                    <span className="hero-badge">Despre noi</span>
                    <h1>
                        Pasiunea pentru pescuit,<br />
                        <span>tradusă în excelență</span>
                    </h1>
                    <p className="hero-lead">
                        De peste 15 ani, oferim pescarilor din toată România cele mai bune echipamente și consiliere profesională.
                    </p>
                </div>
            </section>

            {/* Story Section */}
            <section className="section-container">
                <div className="story-grid">
                    <div className="content">
                        <span className="section-badge">Povestea noastră</span>
                        <h2>Totul a început cu o pasiune</h2>
                        <p>FishingShop a luat naștere în 2009, dintr-o pasiune autentică pentru pescuit și dorința de a oferi pescarilor români acces la cele mai bune echipamente de pe piață.</p>
                        <p>Fondat de o echipă de pescari profesioniști, magazinul nostru s-a transformat treptat dintr-un mic punct de vânzare local într-unul dintre cele mai respectate magazine de pescuit din România.</p>
                        <p>Astăzi, cu peste 500 de produse în catalog și mii de clienți mulțumiți, continuăm să oferim nu doar echipamente de calitate, ci și o experiență completă de shopping și consiliere personalizată.</p>
                    </div>
                    <div className="image-wrapper">
                        <div className="img-container">
                            <img
                                src="https://images.unsplash.com/photo-1765297647851-4685ca56b8a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXNoaW5nJTIwbGFrZSUyMG5hdHVyZSUyMHBlYWNlZnVsfGVufDF8fHx8MTc2OTUxMTYxMXww&ixlib=rb-4.1.0&q=80&w=1080"
                                alt="Pescuit la lac"
                            />
                        </div>
                        <div className="stat-card">
                            <span className="stat-number">15+</span>
                            <span className="stat-label">Ani experiență</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Partners/Grid 2 Section */}
            <section className="section-container" style={{ paddingTop: 0 }}>
                <div className="story-grid">
                    <div className="image-wrapper">
                        {/* Notice: in despre.html the image has clip-path applied DIRECTLY to it */}
                        {/* And the stat card is OUTSIDE the clip-path container but absolute positioned relative to wrapper */}
                        <div className="img-container" style={{ boxShadow: 'none', background: 'transparent', overflow: 'visible' }}>
                            <img
                                src="https://images.unsplash.com/photo-1632137923990-f9758ae65cb5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXNoaW5nJTIwZXF1aXBtZW50JTIwcHJvZmVzc2lvbmFsJTIwc2hvcHxlbnwxfHx8fDE3Njk1MTE2MTJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                                alt="Magazin echipamente pescuit"
                                className="clip-path-custom"
                            />
                        </div>
                        <div className="stat-card top-right">
                            <span className="stat-number">500+</span>
                            <span className="stat-label">Produse</span>
                        </div>
                    </div>
                    <div className="content">
                        <span className="section-badge accent">Excelență în servicii</span>
                        <h2>Partenerul tău de încredere</h2>
                        <p>Nu suntem doar un magazin online - suntem o comunitate de pasionați care înțeleg nevoile fiecărui pescar, de la începător până la profesionist.</p>
                        <p>Fiecare produs din catalogul nostru este selectat cu grijă și testat de echipa noastră. Colaborăm direct cu cei mai mari producători mondiali pentru a asigura autenticitatea și calitatea supremă.</p>
                        <p>Echipa noastră de specialiști este mereu disponibilă să te ajute să alegi echipamentul potrivit pentru stilul tău de pescuit și speciile țintă.</p>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="values-section">
                <div className="section-header">
                    <span className="section-badge">Valorile noastre</span>
                    <h2>Ce ne ghidează</h2>
                    <p>Principiile care stau la baza fiecărei decizii și acțiuni</p>
                </div>
                <div className="values-grid">
                    {/* Card 1 */}
                    <div className="value-card">
                        <div className="icon-box primary">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-heart h-8 w-8"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>
                        </div>
                        <h3>Pasiune</h3>
                        <p>Fiecare membru al echipei noastre este un pescar pasionat care înțelege nevoile comunității.</p>
                    </div>
                    {/* Card 2 */}
                    <div className="value-card">
                        <div className="icon-box accent">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield h-8 w-8"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path></svg>
                        </div>
                        <h3>Calitate</h3>
                        <p>Selectăm doar produse de la producători de renume mondial, cu garanție oficială și certificare.</p>
                    </div>
                    {/* Card 3 */}
                    <div className="value-card">
                        <div className="icon-box primary">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-zap h-8 w-8"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"></path></svg>
                        </div>
                        <h3>Rapiditate</h3>
                        <p>Procesăm comenzile rapid și asigurăm livrare în 24-48h în toată România.</p>
                    </div>
                    {/* Card 4 */}
                    <div className="value-card">
                        <div className="icon-box accent">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-target h-8 w-8"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>
                        </div>
                        <h3>Profesionalism</h3>
                        <p>Oferim consiliere specializată și suport dedicat pentru fiecare client în parte.</p>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="stats-section">
                <div className="bg-image">
                    <img src="https://images.unsplash.com/photo-1614629317884-e7dba8c08331?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXNoaW5nJTIwdGVhbSUyMHByb2Zlc3Npb25hbCUyMGFuZ2xlcnN8ZW58MXx8fHwxNzY5NTExNjEyfDA&ixlib=rb-4.1.0&q=80&w=1080" alt="Echipa" />
                </div>
                <div className="content">
                    <h2>Cifre care vorbesc despre noi</h2>
                    <p>Peste 15 ani de performanță constantă</p>

                    <div className="stats-grid">
                        <div className="stat-item">
                            <div className="icon-circle">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users h-10 w-10 text-white"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                            </div>
                            <div className="number">10k+</div>
                            <div className="label">Clienți mulțumiți</div>
                        </div>
                        <div className="stat-item">
                            <div className="icon-circle">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-package h-10 w-10 text-white"><path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"></path><path d="M12 22V12"></path><polyline points="3.29 7 12 12 20.71 7"></polyline><path d="m7.5 4.27 9 5.15"></path></svg>
                            </div>
                            <div className="number">500+</div>
                            <div className="label">Produse în stoc</div>
                        </div>
                        <div className="stat-item">
                            <div className="icon-circle">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-award h-10 w-10 text-white"><path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"></path><circle cx="12" cy="8" r="6"></circle></svg>
                            </div>
                            <div className="number">15+</div>
                            <div className="label">Ani experiență</div>
                        </div>
                        <div className="stat-item">
                            <div className="icon-circle">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin h-10 w-10 text-white"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg>
                            </div>
                            <div className="number">2</div>
                            <div className="label">Locații fizice</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Showroom Section */}
            <section className="section-container">
                <div className="story-grid">
                    <div className="showroom-card">
                        <div className="card-image-wrapper">
                            <img src="https://images.unsplash.com/photo-1713259038039-5bb89bc68200?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXNoaW5nJTIwc3RvcmUlMjB3YXJlaG91c2UlMjBwcm9kdWN0c3xlbnwxfHx8fDE3Njk1MTE2MTJ8MA&ixlib=rb-4.1.0&q=80&w=1080" alt="Showroom" />
                            <div className="gradient-overlay"></div>
                            <div className="overlay-content">
                                <span className="badge">Showroom București</span>
                                <h3>Vizitează-ne</h3>
                            </div>
                        </div>
                        <div className="card-content">
                            <div className="meta">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin h-5 w-5"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg>
                                <div>
                                    <p className="font-semibold">Strada Pescărușului nr. 42</p>
                                    <p className="text-sm">București, Sector 2, 021345</p>
                                </div>
                            </div>
                            <p className="desc">Vino să vezi și să testezi echipamentele! Showroom-ul nostru oferă acces la întreaga gamă de produse și consiliere din partea specialiștilor.</p>
                        </div>
                    </div>

                    <div className="content">
                        <span className="section-badge">De ce FishingShop?</span>
                        <h2>Avantajele tale</h2>
                        <div className="advantages-list">
                            {/* Advantage 1 */}
                            <div className="advantage-card">
                                <div className="advantage-icon primary">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path></svg>
                                </div>
                                <div>
                                    <h4>Garanție oficială</h4>
                                    <p>Toate produsele cu certificat de autenticitate și garanție de la producător</p>
                                </div>
                            </div>
                            {/* Advantage 2 */}
                            <div className="advantage-card">
                                <div className="advantage-icon accent">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"></path><path d="M12 22V12"></path><polyline points="3.29 7 12 12 20.71 7"></polyline><path d="m7.5 4.27 9 5.15"></path></svg>
                                </div>
                                <div>
                                    <h4>Livrare gratuită</h4>
                                    <p>Pentru comenzi peste 200 RON, în toată România</p>
                                </div>
                            </div>
                            {/* Advantage 3 */}
                            <div className="advantage-card">
                                <div className="advantage-icon primary">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                                </div>
                                <div>
                                    <h4>Consiliere specializată</h4>
                                    <p>Echipă de pescari profesioniști gata să te ajute</p>
                                </div>
                            </div>
                            {/* Advantage 4 */}
                            <div className="advantage-card">
                                <div className="advantage-icon accent">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"></path><circle cx="12" cy="8" r="6"></circle></svg>
                                </div>
                                <div>
                                    <h4>Program fidelitate</h4>
                                    <p>Reduceri de până la 10% pentru clienți fideli</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <div className="section-container" style={{ paddingBottom: 0 }}>
                <section className="cta-section">
                    <h2>Pregătit să-ți îmbunătățești echipamentul?</h2>
                    <p>Explorează catalogul nostru complet și descoperă produsele perfecte pentru stilul tău de pescuit.</p>
                    <div className="buttons">
                        <button className="btn btn-white">Vezi toate produsele</button>
                        <button className="btn btn-outline">Contactează-ne</button>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default About;
