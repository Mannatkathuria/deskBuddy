import { signIn } from "../lib/auth";
import loginImg from "../assets/auth-illustration.webp";

function Login({ setPage, setUser, darkMode, setDarkMode }) {
  const handleLogin = async () => {
    const username = document.getElementById("login-username").value.trim();
    const password = document.getElementById("login-password").value;

    try {
      const user = await signIn(username, password);
      if (user) setUser(user);
      else alert("Invalid credentials");
    } catch (error) {
      console.error(error);
      alert("Sign-in failed. Open the app over HTTPS or on localhost and try again.");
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

        <input id="login-username" placeholder="Username" />
        <input
          id="login-password"
          type="password"
          placeholder="Password"
        />

        <span className="forgot">Forgot Password?</span>

        <button className="primary-btn" onClick={handleLogin}>
          Login
        </button>

        <div className="switch-row">
          <span>Don’t have an account?</span>
          <button
            className="switch-btn"
            onClick={() => setPage("signup")}
          >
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

          <img
            src={loginImg}
            alt=""
            className="welcome-img"
          />
        </div>
      </div>
    </div>
  );
}

export default Login;
