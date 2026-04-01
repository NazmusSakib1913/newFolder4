// Importing useState to track which tab view is currently active, toggling between product listing and cart views
import { useState } from 'react';
import ProductCard from './ProductCard';
import CartSection from './CartSection';
// Product data is stored in a separate JSON file which makes it easy to update inventory without touching component logic
import productsData from '../data/products.json';

// ProductSection manages the toggle between product listing and cart views, receiving cart state and handler functions as props
const ProductSection = ({ cart, onAddToCart, onRemoveFromCart, onClearCart }) => {
    // The activeTab state determines whether to show the product grid or the shopping cart view to the user
    const [activeTab, setActiveTab] = useState('product');

    return (
        <section id="products" className="product-section">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Premium Digital Tools</h2>
                    <p className="section-subtitle">
                        Choose from our curated collection of premium digital products designed
                        to boost your productivity and creativity.
                    </p>
                    {/* Toggle buttons allow users to switch between browsing available products and viewing their selected cart items */}
                    <div className="toggle-buttons">
                        <button
                            onClick={() => setActiveTab('product')}
                            className={`toggle-btn ${activeTab === 'product' ? 'active' : ''}`}
                        >
                            Products
                        </button>
                        <button
                            onClick={() => setActiveTab('cart')}
                            className={`toggle-btn ${activeTab === 'cart' ? 'active' : ''}`}
                        >
                            Cart ({cart.length})
                        </button>
                    </div>
                </div>

                {/* Conditional rendering displays either the product grid or cart section based on the currently selected tab */}
                {activeTab === 'product' ? (
                    <div className="product-grid">
                        {/* Mapping through the imported products JSON data array to dynamically render individual ProductCard components */}
                        {productsData.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                onAddToCart={onAddToCart}
                                isInCart={cart.some((item) => item.id === product.id)}
                            />
                        ))}
                    </div>
                ) : (
                    <CartSection
                        cart={cart}
                        onRemoveFromCart={onRemoveFromCart}
                        onClearCart={onClearCart}
                    />
                )}
            </div>
        </section>
    );
};

export default ProductSection;

