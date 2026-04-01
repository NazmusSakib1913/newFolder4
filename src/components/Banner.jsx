// Importing the banner illustration image from assets folder to display alongside the hero section text content
import bannerImg from '../assets/banner.png';

// Banner component renders the hero section which is the first visual element users see when they visit the page
const Banner = () => {
    return (
        <section className="banner">
            <div className="container">
                {/* Main content area containing the headline, description text, notification badge, and call-to-action buttons */}
                <div className="banner-content">
                    <div className="banner-badge">
                        <span className="banner-badge-dot"></span>
                        New: AI-Powered Tools Available
                    </div>
                    {/* Primary heading uses a large bold font to immediately capture visitor attention and communicate the core value */}
                    <h1 className="banner-title">
                        Supercharge Your<br />Digital Workflow
                    </h1>
                    <p className="banner-description">
                        Access premium AI tools, design assets, templates, and productivity
                        software—all in one place. Start creating faster today.
                    </p>
                    <span className="banner-explore-link">Explore Products</span>
                    {/* Two CTA buttons give users clear options to either explore products directly or watch a demo video first */}
                    <div className="banner-buttons">
                        <a href="#products" className="btn-explore">Explore Products</a>
                        <a href="#steps" className="btn-demo">
                            <span className="btn-demo-icon">▷</span>
                            Watch Demo
                        </a>
                    </div>
                </div>
                {/* Banner illustration provides a visual representation of the digital tools concept right beside the text content */}
                <div className="banner-image">
                    <img src={bannerImg} alt="Digital workflow illustration" />
                </div>
            </div>
        </section>
    );
};

export default Banner;

