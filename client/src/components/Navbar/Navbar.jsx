import './Navbar.css';
import { ShoppingBag, Menu } from "lucide-react";
import { useState } from 'react';

function Navbar() {
    const [ menuOpen, setMenuOpen] = useState(false);
    return (
        <nav className="navbar">
            <div className="logo">
                <h1 className="logo-text">THE BLUSH EDIT</h1>
                <p className="tagline">CLOTHES · ACCESSORIES · LITTLE JOYS</p>
            </div>
            <div className="nav-links">
                <a href="#">NEW IN</a>
                <a href="#">CLOTHING</a>
                <a href="#">ACCESSORIES</a>
                <a href="#">SALE</a>
            </div>
            <div className="actions">
                <input
                    type="search"
                    className="search-input"
                    placeholder="Search Products"
                />
                <button className="cart-button">
                    <ShoppingBag size={20}/>
                    <span>Cart</span>
                    </button>
            </div>
            <div className="menu-toggle">
                <button onClick={() => setMenuOpen(!menuOpen)}>
                   <Menu size={20}/>
                </button>
            </div>

            {menuOpen && (
                <div className="mobile-nav-links">
                    <a href="#">NEW IN</a>
                    <a href="#">CLOTHING</a>
                    <a href="#">ACCESSORIES</a>
                    <a href="#">SALE</a>
                </div>
            )}
            
        </nav>
    );
}

export default Navbar;