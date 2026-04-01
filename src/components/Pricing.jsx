// Pricing component showcases the three available subscription tiers allowing users to compare features and choose their ideal plan
const Pricing = () => {
    // Array of pricing plan objects that define each tier with name, price, features list, and button configuration details
    const plans = [
        {
            name: 'Starter',
            subtitle: 'Perfect for getting started',
            price: 0,
            period: '/Month',
            features: [
                'Access to 10 free tools',
                'Basic templates',
                'Community support',
                '1 project per month',
            ],
            cta: 'Get Started Free',
            btnClass: 'primary',
            highlighted: false,
        },
        {
            name: 'Pro',
            subtitle: 'Best for professionals',
            price: 29,
            period: '/Month',
            features: [
                'Access to all premium tools',
                'Unlimited templates',
                'Priority support',
                'Unlimited projects',
                'Cloud sync',
                'Advanced analytics',
            ],
            cta: 'Start Pro Trial',
            btnClass: 'outlined',
            highlighted: true,
            badge: 'Most Popular',
        },
        {
            name: 'Enterprise',
            subtitle: 'For teams and businesses',
            price: 99,
            period: '/Month',
            features: [
                'Everything in Pro',
                'Team collaboration',
                'Custom integrations',
                'Dedicated support',
                'SLA guarantee',
                'Custom branding',
            ],
            cta: 'Contact Sales',
            btnClass: 'primary',
            highlighted: false,
        },
    ];

    return (
        <section id="pricing" className="pricing-section">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Simple, Transparent Pricing</h2>
                    <p className="section-subtitle">
                        Choose the plan that fits your needs. Upgrade or downgrade anytime.
                    </p>
                </div>

                {/* Pricing grid uses three equal columns where the highlighted Pro plan card scales up slightly to draw attention */}
                <div className="pricing-grid">
                    {plans.map((plan, index) => (
                        <div
                            key={index}
                            className={`pricing-card ${plan.highlighted ? 'highlighted' : ''}`}
                        >
                            {/* The Most Popular badge only renders on the Pro plan card using conditional rendering with logical AND */}
                            {plan.badge && (
                                <div className="pricing-badge">{plan.badge}</div>
                            )}

                            <div className="pricing-name">{plan.name}</div>
                            <div className="pricing-subtitle">{plan.subtitle}</div>

                            <div className="pricing-price">
                                <span className="pricing-price-value">${plan.price}</span>
                                <span className="pricing-price-period">{plan.period}</span>
                            </div>

                            {/* Each plan dynamically renders its feature list with checkmark icons to highlight included benefits clearly */}
                            <div className="pricing-features">
                                {plan.features.map((feature, fIndex) => (
                                    <div key={fIndex} className="pricing-feature">
                                        <span className="pricing-feature-check">✓</span>
                                        {feature}
                                    </div>
                                ))}
                            </div>

                            <button className={`btn-pricing ${plan.btnClass}`}>
                                {plan.cta}
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Pricing;

