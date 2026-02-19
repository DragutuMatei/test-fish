import React, { useState } from 'react';
import { User, Package, MapPin, Settings, LogOut, Download, Eye, Truck, CheckCircle } from 'lucide-react';
import './UserProfile.scss';

const UserProfile = () => {
    const [activeTab, setActiveTab] = useState('orders');

    const orders = [
        {
            id: 'FS-2024-001234',
            date: '20 ianuarie 2024',
            time: '10:30',
            status: 'Delivered',
            total: '628.99',
            items: [
                { name: 'Lanseta Telescopică Carbon Pro 3.6m', price: '349.99', quantity: 1, image: 'https://images.unsplash.com/photo-1544552866-d3ed42536cfd?w=800' },
                { name: 'Mulineta Spinning Pro 3000', price: '279.00', quantity: 1, image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800' }
            ],
            address: 'Str. Pescărușului nr. 45, București'
        },
        {
            id: 'FS-2024-001189',
            date: '15 ianuarie 2024',
            time: '14:20',
            status: 'Shipped',
            total: '459.00',
            items: [
                { name: 'Mulineta Carp Runner 6000', price: '459.00', quantity: 1, image: 'https://images.unsplash.com/photo-1504851149312-7a075b496cc7?w=800' }
            ],
            address: 'Str. Pescărușului nr. 45, București'
        },
        {
            id: 'FS-2024-000987',
            date: '10 ianuarie 2024',
            time: '09:15',
            status: 'Processing',
            total: '197.00',
            items: [
                { name: 'Set Momeli Artificiale 20 buc', price: '129.99', quantity: 1, image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800' },
                { name: 'Wobbler Floating 12cm - Pike Hunter', price: '67.00', quantity: 1, image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=800' }
            ],
            address: 'Str. Pescărușului nr. 45, București'
        }
    ];

    const getStatusBadge = (status) => {
        switch (status) {
            case 'Delivered':
                return <span className="badge badge-success"><CheckCircle size={12} /> Livrată</span>;
            case 'Shipped':
                return <span className="badge badge-info"><Truck size={12} /> Expediată</span>;
            case 'Processing':
                return <span className="badge badge-warning"><Package size={12} /> În procesare</span>;
            default:
                return <span className="badge">{status}</span>;
        }
    };

    return (
        <div className="user-profile-page">
            <div className="profile-header">
                <div className="container">
                    <h1>Contul meu</h1>
                    <p>Bine ai revenit, Ion Popescu</p>
                </div>
            </div>

            <div className="container profile-content">
                <div className="profile-grid">
                    {/* Sidebar */}
                    <aside className="profile-sidebar">
                        <div className="user-card">
                            <div className="user-info">
                                <div className="avatar">
                                    <User size={32} />
                                </div>
                                <div className="info-text">
                                    <h3>Ion Popescu</h3>
                                    <p>ion.popescu@email.com</p>
                                </div>
                            </div>
                            <nav className="profile-nav">
                                <button
                                    className={`nav-card ${activeTab === 'orders' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('orders')}
                                >
                                    <div className="icon-box"><Package size={20} /></div>
                                    <div className="nav-text">
                                        <span className="title">Comenzile mele</span>
                                        <span className="subtitle">Istoric și status livrare</span>
                                    </div>
                                </button>
                                <button
                                    className={`nav-card ${activeTab === 'addresses' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('addresses')}
                                >
                                    <div className="icon-box"><MapPin size={20} /></div>
                                    <div className="nav-text">
                                        <span className="title">Adrese</span>
                                        <span className="subtitle">Gestionează livrarea</span>
                                    </div>
                                </button>
                                <button
                                    className={`nav-card ${activeTab === 'settings' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('settings')}
                                >
                                    <div className="icon-box"><Settings size={20} /></div>
                                    <div className="nav-text">
                                        <span className="title">Setări cont</span>
                                        <span className="subtitle">Date personale și securitate</span>
                                    </div>
                                </button>
                                <div className="separator"></div>
                                <button className="nav-card logout">
                                    <div className="icon-box"><LogOut size={20} /></div>
                                    <div className="nav-text">
                                        <span className="title">Deconectare</span>
                                        <span className="subtitle">Ieșire din cont</span>
                                    </div>
                                </button>
                            </nav>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <div className="profile-main">
                        {/* Mobile Tabs */}
                        <div className="mobile-tabs md:hidden">
                            <button className={activeTab === 'orders' ? 'active' : ''} onClick={() => setActiveTab('orders')}><Package size={16} /></button>
                            <button className={activeTab === 'addresses' ? 'active' : ''} onClick={() => setActiveTab('addresses')}><MapPin size={16} /></button>
                            <button className={activeTab === 'settings' ? 'active' : ''} onClick={() => setActiveTab('settings')}><Settings size={16} /></button>
                        </div>

                        {activeTab === 'orders' && (
                            <div className="orders-section fade-in">
                                <div className="section-header">
                                    <h2>Comenzile mele</h2>
                                    <p>Istoric comenzi și status livrare</p>
                                </div>
                                <div className="orders-list">
                                    {orders.map(order => (
                                        <div key={order.id} className="order-card">
                                            <div className="order-header-main">
                                                <div className="order-id-group">
                                                    <h3>Comanda #{order.id}</h3>
                                                    <p className="order-date">{order.date} • {order.items.length} produse</p>
                                                </div>
                                                <div className="order-status-group">
                                                    {getStatusBadge(order.status)}
                                                    <span className="order-total-price">{order.total} RON</span>
                                                </div>
                                            </div>

                                            <div className="order-preview-images">
                                                {order.items.map((item, index) => (
                                                    <div key={index} className="preview-image" title={item.name}>
                                                        <img src={item.image} alt={item.name} />
                                                        <span className="qty-badge">x{item.quantity}</span>
                                                    </div>
                                                ))}
                                            </div>

                                            <div className="order-footer">
                                                <div className="delivery-text">
                                                    <MapPin size={14} /> Livrare la: {order.address}
                                                </div>
                                                <div className="order-actions">
                                                    <button className="action-btn outline">Vezi detalii</button>
                                                    {order.status === 'Delivered' && (
                                                        <button className="action-btn outline"><Download size={14} /> Factură</button>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === 'addresses' && (
                            <div className="addresses-section fade-in">
                                <div className="section-header">
                                    <h2>Adresele mele</h2>
                                    <p>Gestionează adresele de livrare</p>
                                </div>
                                <div className="addresses-grid">
                                    <div className="address-card">
                                        <div className="card-badge">Implicită</div>
                                        <h3>Acasă</h3>
                                        <p>Str. Pescărușului nr. 45</p>
                                        <p>București, Sector 2</p>
                                        <p>0722 123 456</p>
                                        <div className="card-actions">
                                            <button className="text-btn">Editează</button>
                                            <button className="text-btn delete">Șterge</button>
                                        </div>
                                    </div>
                                    <div className="address-card new-address">
                                        <div className="plus-icon">+</div>
                                        <p>Adaugă adresă nouă</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'settings' && (
                            <div className="settings-section fade-in">
                                <div className="section-header">
                                    <h2>Setări cont</h2>
                                    <p>Actualizează informațiile personale</p>
                                </div>
                                <form className="settings-form" onSubmit={(e) => e.preventDefault()}>
                                    <div className="form-group">
                                        <label>Nume complet</label>
                                        <input type="text" defaultValue="Ion Popescu" />
                                    </div>
                                    <div className="form-group">
                                        <label>Email</label>
                                        <input type="email" defaultValue="ion.popescu@email.com" />
                                    </div>
                                    <div className="form-group">
                                        <label>Telefon</label>
                                        <input type="tel" defaultValue="0722 123 456" />
                                    </div>

                                    <div className="password-section">
                                        <h3>Schimbă parola</h3>
                                        <div className="form-group">
                                            <label>Parola actuală</label>
                                            <input type="password" placeholder="••••••••" />
                                        </div>
                                        <div className="form-group">
                                            <label>Parola nouă</label>
                                            <input type="password" placeholder="••••••••" />
                                        </div>
                                    </div>

                                    <div className="form-actions">
                                        <button className="btn-save">Salvează modificările</button>
                                    </div>
                                </form>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserProfile;
