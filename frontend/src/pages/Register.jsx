import { Link } from "react-router-dom";

function Register() {
  return (
    <div>
      <h1>Create Account</h1>

      <form>
        <input
          type="text"
          placeholder="Full Name"
          required
        />

        <input
          type="email"
          placeholder="Email"
          required
        />

        <input
          type="password"
          placeholder="Password"
          required
        />

        <button type="submit">Register</button>
      </form>

      <Link to="/login">Already have an account?</Link>
    </div>
  );
}

export default Register;
