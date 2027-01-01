import { useState } from "react";
//pages/Signup.js
import { createAccount } from "../lib/auth";
import signImg from "../assets/auth-illustration.webp"; 

function Signup({ setPage, darkMode, setDarkMode }) {
    const [error, setError] = useState("");

    const handleSignup = async (event) => {
      event.preventDefault();
      setError("");
      const name = document.getElementById("name").value.trim();
      const username = document.getElementById("username").value.trim();
      const password = document.getElementById("password").value;
  
      if (!name || !username || !password) {
        setError("Please fill all fields.");
        return;
      }
  
      try {
        await createAccount({ name, username, password });
      } catch (error) {
        console.error(error);
        setError("Could not create the account. Open the app over HTTPS or on localhost.");
        return;
      }
  
      setPage("login");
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
          <h2>Sign Up</h2>
          <p className="subtitle">Enter your account details</p>
  
          <form className="auth-form" onSubmit={handleSignup}>
          <input id="name" aria-label="Full Name" autoComplete="name" placeholder="Full Name" />
          <input id="username" aria-label="Username" autoComplete="username" placeholder="Username" />
          <input id="password" aria-label="Password" autoComplete="new-password" type="password" placeholder="Password" />
  
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}

          <button type="submit" className="primary-btn">
            Create Account
          </button>
          </form>
  
          <div className="switch-row">
            <span>Already have an account?</span>
            <button type="button" className="switch-btn" onClick={() => setPage("login")}>
              Login
            </button>
          </div>
        </div>
  
        <div className="auth-right">
          <div className="welcome-card">
            <h1>
              Welcome to <br />
              <span>Desk Buddy</span>
            </h1>
            <p>Create your account to get started</p>
  
            <img
              src={signImg}
              alt=""
              className="welcome-img"
            />
          </div>
        </div>
      </div>
    );
  }
  
  export default Signup;
  