// Navbar component receives cartCount prop to display the current number of items in the shopping cart badge
const Navbar = ({ cartCount }) => {
    return (
        // The sticky navigation bar stays fixed at the top of the viewport while users scroll through page content
        <nav className="navbar">
            <div className="container">
                <a href="#" className="navbar-logo">DigiTools</a>

                {/* Navigation links section containing anchor links that smoothly scroll to different page sections on click */}
                <div className="navbar-links">
                    <a href="#products">Products</a>
                    <a href="#steps">Features</a>
                    <a href="#pricing">Pricing</a>
                    <a href="#footer">Testimonials</a>
                    <a href="#footer">FAQ</a>
                </div>

                {/* Right side of navbar contains the cart icon with dynamic badge counter, login button, and CTA button */}
                <div className="navbar-right">
                    <a href="#products" className="navbar-cart">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                        </svg>
                        {/* Only showing the cart badge when there are items in cart, otherwise it stays completely hidden from view */}
                        {cartCount > 0 && (
                            <span className="navbar-cart-badge">{cartCount}</span>
                        )}
                    </a>

                    <button className="navbar-login">Login</button>
                    <button className="btn-get-started">Get Started</button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

