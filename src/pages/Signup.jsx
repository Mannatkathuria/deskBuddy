//pages/Signup.js
import { createAccount } from "../lib/auth";
import signImg from "../assets/auth-illustration.webp"; 

function Signup({ setPage, darkMode, setDarkMode }) {
    const handleSignup = async () => {
      const name = document.getElementById("name").value.trim();
      const username = document.getElementById("username").value.trim();
      const password = document.getElementById("password").value;
  
      if (!name || !username || !password) {
        alert("Please fill all fields");
        return;
      }
  
      try {
        await createAccount({ name, username, password });
      } catch (error) {
        console.error(error);
        alert("Could not create the account. Open the app over HTTPS or on localhost.");
        return;
      }
  
      alert("Account created successfully!");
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
  
          <input id="name" placeholder="Full Name" />
          <input id="username" placeholder="Username" />
          <input id="password" type="password" placeholder="Password" />
  
          <button className="primary-btn" onClick={handleSignup}>
            Create Account
          </button>
  
          <div className="switch-row">
            <span>Already have an account?</span>
            <button className="switch-btn" onClick={() => setPage("login")}>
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
  