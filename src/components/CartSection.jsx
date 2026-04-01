// Importing toast notifications to provide immediate visual feedback when users remove items or complete the checkout process
import { toast } from 'react-toastify';

// CartSection component handles the display of all items currently in the cart with remove and checkout functionality
const CartSection = ({ cart, onRemoveFromCart, onClearCart }) => {
    // Calculating the total price by summing up all individual item prices in the cart using the JavaScript reduce method
    const total = cart.reduce((sum, item) => sum + item.price, 0);

    // Handles individual item removal from cart and triggers a warning toast notification to confirm the action taken
    const handleRemove = (product) => {
        onRemoveFromCart(product.id);
        toast.warn(`${product.name} removed from cart!`, {
            position: 'top-right',
            autoClose: 2000,
        });
    };

    // Processes the checkout by clearing all cart items and displaying a celebratory success toast message to the user
    const handleCheckout = () => {
        onClearCart();
        toast.success('🎉 Checkout successful! All items cleared.', {
            position: 'top-right',
            autoClose: 3000,
        });
    };

    // When the cart is empty we show a friendly placeholder message encouraging users to browse and add some products
    if (cart.length === 0) {
        return (
            <div className="cart-empty">
                <div className="cart-empty-icon">🛒</div>
                <h3>Your Cart is Empty</h3>
                <p>Browse our premium digital tools and add your favorites to the cart to get started.</p>
            </div>
        );
    }

    return (
        <div className="cart-section">
            <h3 className="cart-title">Your Cart ({cart.length} {cart.length === 1 ? 'item' : 'items'})</h3>

            {/* Iterating through each cart item to render its icon, name, price, and a remove button for easy deletion */}
            <div className="cart-items">
                {cart.map((item) => {
                    const iconPath = `/products/${item.icon}`;
                    return (
                        <div key={item.id} className="cart-item">
                            <div className="cart-item-info">
                                <div className="cart-item-icon">
                                    <img src={iconPath} alt={item.name} />
                                </div>
                                <div>
                                    <div className="cart-item-name">{item.name}</div>
                                    <div className="cart-item-price">${item.price}</div>
                                </div>
                            </div>
                            <button
                                onClick={() => handleRemove(item)}
                                className="cart-item-remove"
                                title="Remove from cart"
                            >
                                ✕
                            </button>
                        </div>
                    );
                })}
            </div>

            {/* Cart footer section displays the calculated total price and a prominent checkout button for completing the purchase */}
            <div className="cart-footer">
                <div className="cart-total">
                    <span className="cart-total-label">Total</span>
                    <span className="cart-total-value">${total}</span>
                </div>
                <button onClick={handleCheckout} className="btn-checkout">
                    Proceed to Checkout
                </button>
            </div>
        </div>
    );
};

export default CartSection;

