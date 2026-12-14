import './Navbar.css';
import { ShoppingBag, Menu, Search } from "lucide-react";
import { useState } from 'react';

function Navbar() {
    const [ menuOpen, setMenuOpen] = useState(false);
    const [cartOpen, setCartOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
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
                    onClick={() => setSearchOpen(true)}
                />
                <button className="cart-button" onClick={() => setCartOpen(true)}>
                    <ShoppingBag size={20}/>
                    <span>Cart</span>
                </button>
            </div>
            <div className="mobile-actions">
                <button
                        className="mobile-search-button"
                        onClick={() => setSearchOpen(!searchOpen)}
                    >
                        <Search size={20} />
                    </button>

                <button
                    className="mobile-cart-button"
                    onClick={() => setCartOpen(true)}
                >
                    <ShoppingBag size={20} />
                </button>

                <button
                    className="menu-toggle"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    <Menu size={20} />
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

            <div className={`cart-overlay ${cartOpen ? 'cart-open' : ''}`}>
                    <div className="cart-drawer">
                        <div className="cart-header">
                            <h2>Shopping Cart</h2>
                            <button onClick={() => setCartOpen(false)}>
                                x
                            </button>
                        </div>
                        <p>Your cart is currently empty.</p>
                    </div>
            </div>

            <div className={`search-overlay ${searchOpen ? 'search-open' : ''}`}>
                <div className="search-drawer">
                    <div className="search-header">
                        <h2>Search Products</h2>
                        <button onClick={() => setSearchOpen(false)}>
                            x
                        </button>
                    </div>

                    <input
                        type="search"
                        className="search-field"
                        placeholder="Search products..."
                        value={searchTerm}
                        onChange={(event) => setSearchTerm(event.target.value)}
                    />
                    <p>You searched for: {searchTerm}</p>

                    <p>Find your favourite styles.</p>
                </div>
            </div>
            
            
        </nav>
    );
}

export default Navbar;