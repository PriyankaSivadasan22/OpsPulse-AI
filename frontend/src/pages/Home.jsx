
import { Link } from "react-router-dom";
import "../App.css";

function Home() {
  return (
    <div className="home-page">

      <nav className="main-nav">
        <h2 className="logo">OpsPulse AI</h2>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/features">Features</Link>
          <Link to="/login">Login</Link>
          <Link to="/register" className="nav-register">
            Get Started
          </Link>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">

          <span className="hero-tag">
            Intelligent IT Monitoring Platform
          </span>

          <h1>
            Predict IT Incidents
            <br />
            <span>Before They Happen.</span>
          </h1>

          <p>
            Monitor your IT infrastructure intelligently,
            identify unusual system behaviour, and predict
            potential incidents before they affect your business.
            Make IT operations smarter, faster, and more reliable.
          </p>

          <div className="hero-actions">
            <Link to="/register" className="primary-btn">
              Get Started →
            </Link>

            <Link to="/features" className="secondary-btn">
              Explore Features →
            </Link>
          </div>

          <div className="hero-note">
            Smart Monitoring · Early Detection · Better IT Management
          </div>

        </div>
      </section>

      <section className="home-intro">

        <div className="section-heading">
          <span>ABOUT THE PLATFORM</span>
          <h2>Smarter Monitoring for Better IT Operations</h2>
          <p>
            OpsPulse AI helps IT teams understand system performance,
            detect abnormal activities, and manage incidents efficiently
            through intelligent monitoring and analysis.
          </p>
        </div>

        <div className="home-cards">

          <div className="home-card">
            <div className="home-icon">01</div>
            <h3>Real-Time Monitoring</h3>
            <p>
              Continuously monitor important system metrics
              and understand infrastructure performance.
            </p>
          </div>

          <div className="home-card">
            <div className="home-icon">02</div>
            <h3>Incident Prediction</h3>
            <p>
              Analyse system patterns and identify possible
              incidents before they become serious problems.
            </p>
          </div>

          <div className="home-card">
            <div className="home-icon">03</div>
            <h3>Root Cause Analysis</h3>
            <p>
              Understand potential reasons behind system
              issues and support faster troubleshooting.
            </p>
          </div>

        </div>
      </section>

      <section className="home-highlight">

        <div>
          <span>WHY OPSPULSE AI?</span>
          <h2>Move from Reactive IT Support to Proactive IT Management.</h2>
          <p>
            Instead of waiting for system failures, OpsPulse AI
            focuses on early detection, intelligent analysis,
            and better incident management.
          </p>
          <Link to="/about" className="primary-btn">
            Discover More →
          </Link>
        </div>

      </section>

      <footer className="home-footer">
        <h2>OpsPulse AI</h2>
        <p>Intelligent Monitoring. Reliable Operations.</p>
        <span>© 2027 OpsPulse AI. All rights reserved.</span>
      </footer>

    </div>
  );
}

export default Home;
