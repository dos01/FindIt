import React from 'react';

const Navbar: React.FC = () => {
    return (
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
};

export default Navbar;
