import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <nav>
        <h2>OpsPulse AI</h2>

        <div>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/features">Features</Link>
          <Link to="/login">Login</Link>
        </div>
      </nav>

      <section className="hero">
        <h1>
          Predict IT Incidents
          <br />
          Before They Happen
        </h1>

        <p>
          Intelligent AI-powered IT monitoring
          and incident management platform.
        </p>

        <Link to="/register">
          <button>Get Started</button>
        </Link>
      </section>
    </div>
  );
}

export default Home;
