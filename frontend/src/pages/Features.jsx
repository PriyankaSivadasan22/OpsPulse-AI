
import { Link } from "react-router-dom";

function Features() {
  const features = [
    {
      number: "01",
      title: "Live System Monitoring",
      description: "Monitor system performance and infrastructure activity from one place."
    },
    {
      number: "02",
      title: "AI Incident Prediction",
      description: "Analyse system patterns to identify potential IT incidents early."
    },
    {
      number: "03",
      title: "Anomaly Detection",
      description: "Identify unusual behaviour and unexpected changes in system data."
    },
    {
      number: "04",
      title: "Root Cause Analysis",
      description: "Understand possible reasons behind system failures and incidents."
    },
    {
      number: "05",
      title: "AI Recommendations",
      description: "Get useful recommendations to support IT troubleshooting."
    },
    {
      number: "06",
      title: "Incident Management",
      description: "Organise, track and manage IT incidents efficiently."
    }
  ];

  return (
    <div className="info-page">
      <nav className="main-nav">
        <h2 className="logo">OpsPulse AI</h2>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/features">Features</Link>
          <Link to="/login">Login</Link>
        </div>
      </nav>

      <section className="features-hero">
        <span className="hero-tag">WHAT WE OFFER</span>
        <h1>Powerful Features for Smarter IT</h1>
        <p>
          Everything you need to monitor systems,
          identify risks and manage IT incidents.
        </p>
      </section>

      <section className="features-grid">
        {features.map((feature) => (
          <div className="feature-card" key={feature.number}>
            <span className="feature-number">{feature.number}</span>
            <h2>{feature.title}</h2>
            <p>{feature.description}</p>
          </div>
        ))}
      </section>

      <section className="features-bottom">
        <h2>Ready to Explore OpsPulse AI?</h2>
        <Link to="/register" className="primary-btn">
          Get Started
        </Link>
      </section>
    </div>
  );
}

export default Features;
