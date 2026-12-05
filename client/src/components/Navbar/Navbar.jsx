import './Navbar.css';

function Navbar() {
    return (
        <nav className="navbar">
            <div className="logo">
                <h1 className="logo-text">THE BLUSH EDIT</h1>
            </div>
            <div className="nav-links">
                <a href="#">NEW IN</a>
                <a href="#">CLOTHING</a>
                <a href="#">ACCESSORIES</a>
                <a href="#">SALE</a>
            </div>
            <div className="search-bar">
                <textarea className="search-input" placeholder="Search Products"></textarea>
                <button className="search-button">Search</button>
            </div>
            <div className ="cart-icon">
                <button className="cart-button">Cart</button>
            </div>
        </nav>
    )
}

export default Navbar;