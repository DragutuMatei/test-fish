import React, { useState, useEffect } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Search, Menu, X, Heart, Smartphone, Mail, ChevronDown, ChevronRight } from 'lucide-react';
import './Header.scss';
import { categories } from '../../../data/mockData';
import { useCart } from '../../../context/CartContext';
import { useWishlist } from '../../../context/WishlistContext';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeCategory, setActiveCategory] = useState(null); // Track open desktop subcategory

    const { cartCount } = useCart();
    const { wishlistItems } = useWishlist();

    const navigate = useNavigate();

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 0);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
    const toggleSubcategory = (e, categoryId) => {
        e.preventDefault();
        e.stopPropagation();
        console.log("Toggling category:", categoryId); // Debug Log
        setActiveCategory(activeCategory === categoryId ? null : categoryId);
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
            setIsMenuOpen(false); // Close mobile menu if open
        }
    };

    return (
        <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
            <div className="top-bar hidden md:block">
                <div className="container top-bar-content">
                    <div className="contact-info flex items-center gap-4" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        <a href="tel:+40700000000" className="flex items-center gap-2 hover:text-white/80 transition-colors" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'inherit', textDecoration: 'none' }}>
                            <Smartphone size={14} />
                            <span>+40 700 000 000</span>
                        </a>
                        <a href="mailto:contact@fishingstore.ro" className="flex items-center gap-2 hover:text-white/80 transition-colors" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'inherit', textDecoration: 'none' }}>
                            <Mail size={14} />
                            <span>contact@fishingstore.ro</span>
                        </a>
                    </div>
                </div>
            </div>

            <div className="container main-nav-container">
                <div className="main-nav-content">
                    {/* Branding */}
                    <div className="branding-section" onClick={() => navigate('/')}>
                        <div className="logo-container" style={{ width: 'auto', height: '2.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <img
                                src="/logo.svg"
                                alt="Fishing Store Logo SVG"
                                className="logo-img-svg"
                                style={{ height: '100%', width: 'auto', objectFit: 'contain' }}
                            />
                            <img
                                src="/logo.jpeg"
                                alt="Fishing Store Logo JPEG"
                                className="logo-img-jpeg"
                                style={{ height: '100%', width: 'auto', objectFit: 'contain', borderRadius: '4px' }}
                            />
                        </div>
                        <div className="branding-text md:block">
                            <h1>FISHING STORE</h1>
                            <p>Premium Equipment</p>
                        </div>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="desktop-nav  lg:flex">
                        <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>Acasa</NavLink>

                        <div className="nav-item dropdown-container">
                            <button className="dropdown-trigger flex items-center gap-1" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', background: 'none', border: 'none', cursor: 'pointer', font: 'inherit', color: 'inherit', padding: 0 }}>
                                Categorii <ChevronDown size={14} />
                            </button>

                            <div className="dropdown-menu" style={{ width: '280px', padding: '1rem', maxHeight: '80vh', overflowY: 'auto' }}>
                                {categories.map((cat) => {
                                    const isExpanded = activeCategory === cat.id;
                                    return (
                                        <div key={cat.id} className="dropdown-category mb-2">
                                            <div className="flex items-center gap-1">
                                                <Link
                                                    to={`/products?category=${cat.id}`}
                                                    className={`flex-1 flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all hover:bg-muted ${isExpanded ? 'bg-muted font-medium' : ''}`}
                                                    style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center', gap: '0.5rem', flex: 1, padding: '0.5rem 0.75rem', borderRadius: '0.5rem', transition: 'all 0.2s' }}
                                                    onClick={() => setIsMenuOpen(false)}
                                                >
                                                    <span className="text-lg">{cat.icon}</span>
                                                    <span className="flex-1 text-left">{cat.name}</span>
                                                </Link>

                                                {cat.subcategories && cat.subcategories.length > 0 && (
                                                    <button
                                                        type="button"
                                                        className={`inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-all hover:bg-accent rounded-md h-8 w-8 p-0 flex-shrink-0 ${isExpanded ? 'rotate-180 text-primary' : 'text-muted-foreground'}`}
                                                        style={{
                                                            background: 'none',
                                                            border: 'none',
                                                            cursor: 'pointer',
                                                            width: '2rem',
                                                            height: '2rem',
                                                            display: 'inline-flex',
                                                            alignItems: 'center',
                                                            justifyContent: 'center',
                                                            transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                                                            transition: 'transform 0.2s',
                                                            color: isExpanded ? '#CCFF00' : 'inherit'
                                                        }}
                                                        onClick={(e) => {
                                                            e.preventDefault();
                                                            e.stopPropagation();
                                                            toggleSubcategory(e, cat.id);
                                                        }}
                                                    >
                                                        <ChevronDown size={16} />
                                                    </button>
                                                )}
                                            </div>

                                            {/* Subcategories - Accordion Body */}
                                            {cat.subcategories && cat.subcategories.length > 0 && isExpanded && (
                                                <div
                                                    className="dropdown-subcategory-list"
                                                    style={{
                                                        paddingLeft: '1rem',
                                                        marginTop: '0.25rem',
                                                        display: 'flex',
                                                        flexDirection: 'column',
                                                        gap: '0.25rem',
                                                        borderLeft: '2px solid rgba(255,255,255,0.1)', // Mimic filter style
                                                        marginLeft: '0.75rem',
                                                        paddingLeft: '1rem'
                                                    }}
                                                >
                                                    {cat.subcategories.map(sub => (
                                                        <Link
                                                            key={sub.id}
                                                            to={`/products?category=${cat.id}&subcategory=${sub.id}`}
                                                            className="block px-3 py-1.5 text-sm rounded-md text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
                                                            style={{
                                                                textDecoration: 'none',
                                                                color: 'rgba(255,255,255,0.7)',
                                                                padding: '0.375rem 0.75rem',
                                                                borderRadius: '0.375rem',
                                                                display: 'block',
                                                                fontSize: '0.875rem',
                                                                transition: 'all 0.2s'
                                                            }}
                                                            onClick={() => setIsMenuOpen(false)}
                                                        >
                                                            {sub.name}
                                                        </Link>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        <NavLink to="/products" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>Produse</NavLink>
                        <NavLink to="/about" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>Despre Noi</NavLink>
                        <NavLink to="/contact" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>Contact</NavLink>
                    </nav>

                    {/* Actions & Search */}
                    <div className="header-actions">
                        <form onSubmit={handleSearch} className="search-wrapper  md:block">
                            <div style={{ position: 'relative' }}>
                                <input
                                    type="text"
                                    placeholder="Cauta produse..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                                <button type="submit" style={{ position: 'absolute', right: '0.5rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#666' }}><Search size={18} /></button>
                            </div>
                        </form>

                        <Link to="/wishlist" className="action-btn" title="Favorite">
                            <Heart size={20} />
                            {wishlistItems.length > 0 && <span className="cart-badge">{wishlistItems.length}</span>}
                        </Link>

                        <Link to="/profile" className="action-btn" title="Contul meu">
                            <User size={20} />
                        </Link>

                        <Link to="/cart" className="action-btn cart-btn" title="Cos cumparaturi">
                            <ShoppingCart size={20} />
                            <span className="cart-badge">{cartCount}</span>
                        </Link>

                        <button className="action-btn lg:hidden" onClick={toggleMenu} style={{ display: 'none' }}> {/* Hidden by default in desktop styles, shown in media query if I added one, but here relying on classes */}
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                        {/* Mobile menu toggle need d-lg-none equivalent or media query. I'll use inline style for now or class if supported */}
                        <div className="mobile-toggle">
                            <button className="action-btn" onClick={toggleMenu}>
                                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
                    <div className="mobile-menu-header">
                        <div className="branding" onClick={() => navigate('/')}>
                            <div className="logo-container" style={{ width: '2rem', height: '2rem', color: '#CCFF00' }}>
                                <img
                                    src="/logo.jpeg"
                                    onError={(e) => {
                                        e.target.onerror = null;
                                        e.target.src = "/logo.svg";
                                    }}
                                    alt="Fishing Store"
                                    className="logo-img"
                                    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                                />
                            </div>
                            <span className="font-bold">Fishing Store</span>
                        </div>
                        <button onClick={toggleMenu}><X size={24} /></button>
                    </div>

                    <div className="mobile-search px-4" style={{ padding: '0 1rem' }}>
                        <form onSubmit={handleSearch} className="search-input-wrapper">
                            <Search className="search-icon" size={18} />
                            <input
                                type="text"
                                placeholder="Cauta..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </form>
                    </div>

                    <nav className="mobile-nav">
                        <NavLink to="/" className="mobile-nav-item" onClick={toggleMenu}>Acasa</NavLink>
                        <NavLink to="/products" className="mobile-nav-item" onClick={toggleMenu}>Produse</NavLink>
                        <div className="mobile-nav-group">
                            <div className="mobile-group-title">Categorii</div>
                            <div className="mobile-group-content">
                                {categories.map(cat => (
                                    <div key={cat.id} className="mobile-category-item">
                                        <Link
                                            to={`/products?category=${cat.id}`}
                                            className="mobile-nav-subitem"
                                            onClick={toggleMenu}
                                        >
                                            {cat.name}
                                        </Link>
                                        {cat.subcategories && cat.subcategories.length > 0 && (
                                            <div className="mobile-subcategory-list" style={{ display: 'flex', flexDirection: 'column', gap: '5px', paddingLeft: '15px', borderLeft: '1px solid #333', marginLeft: '10px', marginTop: '5px' }}>
                                                {cat.subcategories.map(sub => (
                                                    <Link
                                                        key={sub.id}
                                                        to={`/products?category=${cat.id}&subcategory=${sub.id}`}
                                                        className="mobile-nav-subitem-child"
                                                        style={{ display: 'block', padding: '5px 10px', fontSize: '14px', color: '#ccc', textDecoration: 'none' }}
                                                        onClick={toggleMenu}
                                                    >
                                                        • {sub.name}
                                                    </Link>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                        <NavLink to="/about" className="mobile-nav-item" onClick={toggleMenu}>Despre Noi</NavLink>
                        <NavLink to="/contact" className="mobile-nav-item" onClick={toggleMenu}>Contact</NavLink>
                        <NavLink to="/wishlist" className="mobile-nav-item" onClick={toggleMenu}>Favorite</NavLink>
                        <NavLink to="/cart" className="mobile-nav-item" onClick={toggleMenu}>Cos Cumparaturi</NavLink>
                        <NavLink to="/profile" className="mobile-nav-item" onClick={toggleMenu}>Contul Meu</NavLink>
                    </nav>
                </div>
            </div>
        </header>
    );
};

export default Header;
