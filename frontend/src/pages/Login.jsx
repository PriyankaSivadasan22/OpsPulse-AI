
import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="auth-page">
      <nav className="main-nav">
        <Link to="/" className="logo">OpsPulse AI</Link>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/features">Features</Link>
          <Link to="/register">Register</Link>
        </div>
      </nav>

      <div className="auth-wrapper">
        <div className="auth-card">
          <span className="hero-tag">WELCOME BACK</span>
          <h1>Sign in to OpsPulse AI</h1>
          <p className="auth-description">
            Access your IT monitoring workspace.
          </p>

          <form onSubmit={(e) => e.preventDefault()}>
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              required
            />

            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              required
            />

            <button type="submit" className="auth-button">
              Login
            </button>
          </form>

          <p className="auth-footer">
            Don't have an account?
            <Link to="/register"> Create Account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
