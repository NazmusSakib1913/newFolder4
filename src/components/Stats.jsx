// Stats component displays the key platform metrics in a visually appealing horizontal bar with a gradient purple background
const Stats = () => {
    return (
        // This section uses CSS gradient background to create a visually striking separator between banner and products sections
        <section className="stats">
            <div className="container">
                {/* Each stat item shows a large numeric value paired with a descriptive label for quick information scanning */}
                <div className="stat-item">
                    <span className="stat-value">50K+</span>
                    <span className="stat-label">Active Users</span>
                </div>
                <div className="stat-divider"></div>
                <div className="stat-item">
                    <span className="stat-value">200+</span>
                    <span className="stat-label">Premium Tools</span>
                </div>
                {/* Vertical divider lines between stats create clear visual separation while maintaining a clean and modern appearance */}
                <div className="stat-divider"></div>
                <div className="stat-item">
                    <span className="stat-value">4.9</span>
                    <span className="stat-label">Rating</span>
                </div>
            </div>
        </section>
    );
};

export default Stats;

