// Importing toast from react-toastify to show success and informational notification messages when cart actions are performed
import { toast } from 'react-toastify';

// ProductCard component renders individual product information including name, price, features, and an interactive buy button
const ProductCard = ({ product, onAddToCart, isInCart }) => {
    // Helper function that returns the appropriate CSS class name based on product tag type for colored badge styling
    const getTagClass = (tagType) => {
        switch (tagType) {
            case 'popular': return 'popular';
            case 'new': return 'new';
            case 'best seller': return 'best-seller';
            default: return '';
        }
    };

    // Converts the payment period value into a user-friendly display label that appears right next to the price amount
    const getPeriodLabel = (period) => {
        switch (period) {
            case 'monthly': return '/Mo';
            case 'yearly': return '/Yr';
            case 'one-time': return '/One-Time';
            default: return '';
        }
    };

    // Constructing the icon image path dynamically by combining the public directory path with the product icon filename
    const iconPath = `/products/${product.icon}`;

    // Handles the buy now button click by checking if product already exists in cart before adding it successfully
    const handleBuyNow = () => {
        if (isInCart) {
            toast.info(`${product.name} is already in your cart!`, {
                position: 'top-right',
                autoClose: 2000,
            });
            return;
        }
        onAddToCart(product);
        toast.success(`${product.name} added to cart!`, {
            position: 'top-right',
            autoClose: 2000,
        });
    };

    return (
        <div className="product-card">
            {/* Card header displays the product icon on the left side and a colored category tag badge on the right */}
            <div className="product-card-header">
                <div className="product-icon">
                    <img src={iconPath} alt={product.name} />
                </div>
                <span className={`product-tag ${getTagClass(product.tagType)}`}>
                    {product.tag}
                </span>
            </div>

            <h3 className="product-name">{product.name}</h3>
            <p className="product-description">{product.description}</p>

            <div className="product-price">
                <span className="product-price-value">${product.price}</span>
                <span className="product-price-period">{getPeriodLabel(product.period)}</span>
            </div>

            {/* Features list maps through the product features array to display each feature with a purple checkmark icon */}
            <div className="product-features">
                {product.features.map((feature, index) => (
                    <div key={index} className="product-feature">
                        <span className="product-feature-check">✓</span>
                        {feature}
                    </div>
                ))}
            </div>

            {/* Buy button dynamically changes its text and background color to reflect whether the product is already in cart */}
            <button
                onClick={handleBuyNow}
                className={`btn-buy-now ${isInCart ? 'added' : ''}`}
            >
                {isInCart ? '✓ Added to Cart' : 'Buy Now'}
            </button>
        </div>
    );
};

export default ProductCard;

