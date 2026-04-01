// Footer component contains the call-to-action banner section, multi-column footer links, social media icons, and copyright information
const Footer = () => {
    return (
        <footer id="footer">
            {/* CTA Section - A gradient banner encouraging users to start their free trial with prominent action buttons */}
            <div className="footer-cta">
                <div className="container">
                    <h2 className="footer-cta-title">Ready To Transform Your Workflow?</h2>
                    <p className="footer-cta-subtitle">
                        Join thousands of professionals who are already using Digitools to work smarter.
                        Start your free trial today.
                    </p>
                    {/* Two contrasting CTA buttons provide clear pathways for users to either explore products or view pricing plans */}
                    <div className="footer-cta-buttons">
                        <a href="#products" className="btn-cta-outline">Explore Products</a>
                        <a href="#pricing" className="btn-cta-solid">View Pricing</a>
                    </div>
                    <p className="footer-cta-note">14-day free trial • No credit card required • Cancel anytime</p>
                </div>
            </div>

            {/* Main Footer - Dark themed section with brand info, navigation columns, and social media links organized in a grid */}
            <div className="footer">
                <div className="container">
                    {/* Footer content grid uses a five-column layout with the brand section taking up twice the width of others */}
                    <div className="footer-content">
                        <div className="footer-brand">
                            <h3>DigiTools</h3>
                            <p>
                                Premium digital tools for creators, professionals, and businesses. Work smarter
                                with our suite of powerful tools.
                            </p>
                        </div>

                        <div className="footer-column">
                            <h4>Product</h4>
                            <ul>
                                <li><a href="#">Features</a></li>
                                <li><a href="#">Pricing</a></li>
                                <li><a href="#">Templates</a></li>
                                <li><a href="#">Integrations</a></li>
                            </ul>
                        </div>

                        <div className="footer-column">
                            <h4>Company</h4>
                            <ul>
                                <li><a href="#">About</a></li>
                                <li><a href="#">Blog</a></li>
                                <li><a href="#">Careers</a></li>
                                <li><a href="#">Press</a></li>
                            </ul>
                        </div>

                        <div className="footer-column">
                            <h4>Resources</h4>
                            <ul>
                                <li><a href="#">Documentation</a></li>
                                <li><a href="#">Help Center</a></li>
                                <li><a href="#">Community</a></li>
                                <li><a href="#">Contact</a></li>
                            </ul>
                        </div>

                        {/* Social links section uses circular icon buttons with hover effects that transition to the brand purple color */}
                        <div className="footer-column">
                            <h4>Social Links</h4>
                            <div className="social-links">
                                <a href="#" className="social-link" aria-label="YouTube">▶</a>
                                <a href="#" className="social-link" aria-label="Facebook">f</a>
                                <a href="#" className="social-link" aria-label="Twitter">𝕏</a>
                            </div>
                        </div>
                    </div>

                    {/* Bottom bar displays copyright notice on the left and essential legal page links on the right side */}
                    <div className="footer-bottom">
                        <p>© 2026 Digitools. All rights reserved.</p>
                        <div className="footer-bottom-links">
                            <a href="#">Privacy Policy</a>
                            <a href="#">Terms of Service</a>
                            <a href="#">Cookies</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

