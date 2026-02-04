import React, { useState } from 'react'
import './App.css'

// Types
interface Item {
    id: number;
    title: string;
    category: string;
    status: 'Lost' | 'Found';
    date: string;
    location: string;
    image: string;
    description?: string;
}

type Category = 'All' | 'Electronics' | 'Pets' | 'Keys' | 'Wallets' | 'Clothing' | 'Other';

// --- Sub-components (in one file for simplicity) ---

const Navbar: React.FC = () => (
    <nav className="navbar glass">
        <div className="nav-content">
            <div className="logo glow-text">Find<span>It</span></div>
            <div className="nav-links">
                <a href="#" className="active">Explore</a>
                <a href="#">Categories</a>
                <a href="#">How it works</a>
            </div>
            <button className="btn-secondary">Login</button>
        </div>
    </nav>
);

const Hero: React.FC<{ onReportLost: () => void; onReportFound: () => void }> = ({ onReportLost, onReportFound }) => (
    <section className="hero">
        <div className="hero-content">
            <h1 className="glow-text">Lost something? Found something?</h1>
            <p>Reconnect with your belongings. The most advanced lost and found platform.</p>
            <div className="hero-actions">
                <button className="btn-primary" onClick={onReportLost}>Report Lost Item</button>
                <button className="btn-secondary" onClick={onReportFound}>Report Found Item</button>
            </div>
        </div>
        <div className="hero-stats glass">
            <div className="stat-item">
                <span className="stat-value">2.4k+</span>
                <span className="stat-label">Items Found</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
                <span className="stat-value">98%</span>
                <span className="stat-label">Success Rate</span>
            </div>
        </div>
    </section>
);

const ItemCard: React.FC<{ item: Item }> = ({ item }) => (
    <div className="item-card glass">
        <div className="card-image">
            <img src={item.image} alt={item.title} />
            <span className={`status-badge ${item.status.toLowerCase()}`}>
                {item.status}
            </span>
        </div>
        <div className="card-info">
            <span className="category-tag">{item.category}</span>
            <h3>{item.title}</h3>
            <p className="location">📍 {item.location}</p>
            <div className="card-footer">
                <span className="date">{item.date}</span>
                <button className="btn-details">Details →</button>
            </div>
        </div>
    </div>
);

const ReportModal: React.FC<{ type: 'Lost' | 'Found', onClose: () => void, onSubmit: (item: Item) => void }> = ({ type, onClose, onSubmit }) => {
    const [formData, setFormData] = useState({
        title: '',
        category: 'Electronics' as Category,
        location: '',
        date: new Date().toISOString().split('T')[0],
        description: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const newItem: Item = {
            ...formData,
            id: Date.now(),
            status: type,
            image: 'https://images.unsplash.com/photo-1540350394557-8d14678e7f91?w=400&auto=format'
        };
        onSubmit(newItem);
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content glass" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>Report {type} Item</h2>
                    <button className="close-btn" onClick={onClose}>&times;</button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Item Name</label>
                        <input type="text" required onChange={e => setFormData({ ...formData, title: e.target.value })} placeholder="e.g. Blue Wallet" />
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Category</label>
                            <select value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value as Category })}>
                                {['Electronics', 'Pets', 'Keys', 'Wallets', 'Clothing', 'Other'].map(cat => <option key={cat} value={cat}>{cat}</option>)}
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Date</label>
                            <input type="date" value={formData.date} onChange={e => setFormData({ ...formData, date: e.target.value })} />
                        </div>
                    </div>
                    <div className="form-group">
                        <label>Location</label>
                        <input type="text" required onChange={e => setFormData({ ...formData, location: e.target.value })} placeholder="e.g. Central Station" />
                    </div>
                    <button type="submit" className="btn-primary w-full">Submit Report</button>
                </form>
            </div>
        </div>
    );
};

// --- Main App Component ---

function App() {
    const [items, setItems] = useState<Item[]>([
        { id: 1, title: 'Lost iPhone 13', category: 'Electronics', status: 'Lost', date: '2024-02-01', location: 'Central Park', image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba3f21?w=400&auto=format' },
        { id: 2, title: 'Found Golden Retriever', category: 'Pets', status: 'Found', date: '2024-02-03', location: 'Downtown', image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&auto=format' },
        { id: 3, title: 'Lost Car Keys', category: 'Keys', status: 'Lost', date: '2024-02-04', location: 'Library', image: 'https://images.unsplash.com/photo-1582139329536-e7284fece509?w=400&auto=format' },
    ])

    const [searchQuery, setSearchQuery] = useState('')
    const [filterCategory, setFilterCategory] = useState<Category>('All')
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [modalType, setModalType] = useState<'Lost' | 'Found'>('Lost')

    const filteredItems = items.filter(item => {
        const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.location.toLowerCase().includes(searchQuery.toLowerCase())
        const matchesFilter = filterCategory === 'All' || item.category === filterCategory
        return matchesSearch && matchesFilter
    })

    return (
        <div className="app-container">
            <Navbar />
            <main>
                <Hero onReportLost={() => { setModalType('Lost'); setIsModalOpen(true); }} onReportFound={() => { setModalType('Found'); setIsModalOpen(true); }} />

                <div className="content-section">
                    <div className="search-filter-container">
                        <div className="search-bar glass">
                            <input
                                type="text"
                                placeholder="Search items..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            <span className="search-icon">🔍</span>
                        </div>
                        <div className="filter-chips">
                            {['All', 'Electronics', 'Pets', 'Keys', 'Wallets', 'Clothing', 'Other'].map(cat => (
                                <button
                                    key={cat}
                                    className={`chip ${filterCategory === cat ? 'active' : ''}`}
                                    onClick={() => setFilterCategory(cat as Category)}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="item-grid">
                        {filteredItems.map(item => <ItemCard key={item.id} item={item} />)}
                    </div>
                </div>
            </main>

            {isModalOpen && (
                <ReportModal
                    type={modalType}
                    onClose={() => setIsModalOpen(false)}
                    onSubmit={(item) => { setItems([item, ...items]); setIsModalOpen(false); }}
                />
            )}

            <footer style={{ textAlign: 'center', padding: '40px 0', opacity: 0.7 }}>
                <p>Built with ❤️ by Dr. Doolittle</p>
            </footer>
        </div>
    )
}

export default App
