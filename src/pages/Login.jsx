import { useState } from "react";
import { signIn } from "../lib/auth";
import loginImg from "../assets/auth-illustration.webp";

function Login({ setPage, setUser, darkMode, setDarkMode }) {
  const [error, setError] = useState("");

  const handleLogin = async (event) => {
    event.preventDefault();
    setError("");
    const username = document.getElementById("login-username").value.trim();
    const password = document.getElementById("login-password").value;

    try {
      const user = await signIn(username, password);
      if (user) setUser(user);
      else setError("Invalid username or password.");
    } catch (error) {
      console.error(error);
      setError("Sign-in failed. Open the app over HTTPS or on localhost and try again.");
    }
  };

  return (
    <div className="auth-wrapper">
      <button
        type="button"
        className="theme-toggle auth-theme-toggle"
        onClick={() => setDarkMode((current) => !current)}
      >
        {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>
      <div className="auth-left">
        <h2>Login</h2>
        <p className="subtitle">Enter your account details</p>

        <form className="auth-form" onSubmit={handleLogin}>
          <input
            id="login-username"
            aria-label="Username"
            autoComplete="username"
            placeholder="Username"
          />
          <input
            id="login-password"
            aria-label="Password"
            autoComplete="current-password"
            type="password"
            placeholder="Password"
          />

          <span className="forgot">Forgot Password?</span>

          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}

          <button type="submit" className="primary-btn">
            Login
          </button>
        </form>

        <div className="switch-row">
          <span>Don’t have an account?</span>
          <button type="button" className="switch-btn" onClick={() => setPage("signup")}>
            Sign up
          </button>
        </div>
      </div>

      <div className="auth-right">
        <div className="welcome-card">
          <h1>
            Welcome to <br />
            <span>Desk Buddy</span>
          </h1>
          <p>Login to access your account</p>

          <img src={loginImg} alt="" className="welcome-img" />
        </div>
      </div>
    </div>
  );
}

export default Login;
