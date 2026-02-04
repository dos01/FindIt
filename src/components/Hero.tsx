import React from 'react';

interface HeroProps {
    onReportLost: () => void;
    onReportFound: () => void;
}

const Hero: React.FC<HeroProps> = ({ onReportLost, onReportFound }) => {
    return (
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
};

export default Hero;
