
import { Link } from "react-router-dom";

function About() {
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

      <section className="about-hero">
        <span className="hero-tag">ABOUT OUR PLATFORM</span>
        <h1>Making IT Operations Smarter</h1>
        <p>
          OpsPulse AI is an intelligent IT incident prediction
          and resolution platform designed to help teams
          identify problems before they become major issues.
        </p>
      </section>

      <section className="about-content">
        <div className="about-card">
          <h2>Who We Are</h2>
          <p>
            OpsPulse AI combines intelligent monitoring and
            data-driven analysis to make IT infrastructure
            management easier and more efficient.
          </p>
        </div>

        <div className="about-card">
          <h2>Our Mission</h2>
          <p>
            Our goal is to help IT teams detect unusual system
            behaviour, understand potential failures and take
            timely action.
          </p>
        </div>

        <div className="about-card">
          <h2>Why OpsPulse AI?</h2>
          <p>
            We focus on early detection, better visibility,
            faster troubleshooting and smarter IT management.
          </p>
        </div>
      </section>

      <section className="about-bottom">
        <h2>Stay Ahead of IT Problems</h2>
        <p>Monitor smarter. Detect earlier. Manage better.</p>
        <Link to="/features" className="primary-btn">
          Explore Our Features
        </Link>
      </section>
    </div>
  );
}

export default About;
