// Importing useState hook from React to manage the shopping cart state throughout the entire application lifecycle
import { useState } from 'react';
// React-Toastify provides beautiful toast notification popups that display user feedback messages for cart actions seamlessly
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Importing all the major section components that together compose the full single-page application layout structure
import Navbar from './components/Navbar';
import Banner from './components/Banner';
import Stats from './components/Stats';
import ProductSection from './components/ProductSection';
import Steps from './components/Steps';
import Pricing from './components/Pricing';
import Footer from './components/Footer';

// The App component serves as the root component and manages global cart state that gets passed down as props
function App() {
    // Initializing the cart state as an empty array which will hold all product objects added by the user
    const [cart, setCart] = useState([]);

    // This function handles adding products to cart while preventing duplicate entries using unique product ID checking
    const addToCart = (product) => {
        setCart((prev) => {
            if (prev.find((item) => item.id === product.id)) {
                return prev;
            }
            return [...prev, product];
        });
    };

    // Removes a specific product from the cart array by filtering out the item matching the given product ID
    const removeFromCart = (productId) => {
        setCart((prev) => prev.filter((item) => item.id !== productId));
    };

    // Clears the entire shopping cart by resetting the state back to an empty array for a fresh start
    const clearCart = () => {
        setCart([]);
    };

    // Rendering the complete page layout with all sections arranged vertically and passing cart-related props where needed
    return (
        <div>
            <Navbar cartCount={cart.length} />
            <Banner />
            <Stats />
            <ProductSection
                cart={cart}
                onAddToCart={addToCart}
                onRemoveFromCart={removeFromCart}
                onClearCart={clearCart}
            />
            <Steps />
            <Pricing />
            <Footer />
            {/* ToastContainer configuration handles the position, auto-close duration, and overall theme for all toast notifications */}
            <ToastContainer
                position="top-right"
                autoClose={2000}
                hideProgressBar={false}
                newestOnTop
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="colored"
            />
        </div>
    );
}

export default App;

