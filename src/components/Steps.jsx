// Importing icon assets for each onboarding step to display visual representations of the sign-up workflow process
import userIcon from '../assets/user.png';
import packageIcon from '../assets/package.png';
import rocketIcon from '../assets/rocket.png';

// Steps component displays a three-step onboarding guide that helps new users understand how to get started quickly
const Steps = () => {
    // Defining the steps data array with each object containing an icon, title, description, and step number label
    const steps = [
        {
            icon: userIcon,
            title: 'Create Account',
            description: 'Sign up for free in seconds. No credit card required to get started.',
            step: '01',
        },
        {
            icon: packageIcon,
            title: 'Choose Products',
            description: 'Browse our catalog and select the tools that fit your needs.',
            step: '02',
        },
        {
            icon: rocketIcon,
            title: 'Start Creating',
            description: 'Download and start using your premium tools immediately.',
            step: '03',
        },
    ];

    return (
        <section id="steps" className="steps-section">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Get Started In 3 Steps</h2>
                    <p className="section-subtitle">
                        Start using premium digital tools in minutes, not hours.
                    </p>
                </div>

                {/* Grid layout renders each step card with a numbered badge, icon, title, and helpful description text */}
                <div className="steps-grid">
                    {steps.map((step, index) => (
                        <div key={index} className="step-card">
                            {/* Step number badge positioned in the top-right corner helps users follow the sequential process order */}
                            <div className="step-number">{step.step}</div>
                            <div className="step-icon">
                                <img src={step.icon} alt={step.title} />
                            </div>
                            <h3 className="step-title">{step.title}</h3>
                            <p className="step-description">{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Steps;

