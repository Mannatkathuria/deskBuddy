import { useState, useEffect } from "react";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import { getSessionUser } from "./lib/auth";
import { readItem, writeItem } from "./lib/storage";
import "./App.css";

function App() {
  const [page, setPage] = useState("login");
  const [user, setUser] = useState(getSessionUser);

  const [darkMode, setDarkMode] = useState(
    readItem("theme") === "dark"
  );

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
      writeItem("theme", "dark");
    } else {
      document.body.classList.remove("dark");
      writeItem("theme", "light");
    }
  }, [darkMode]);

  if (user) {
    return (
      <Dashboard
        setUser={setUser}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />
    );
  }

 return page === "login" ? (
  <Login
    setPage={setPage}
    setUser={setUser}
    darkMode={darkMode}
    setDarkMode={setDarkMode}
  />
) : (
  <Signup
    setPage={setPage}
    darkMode={darkMode}
    setDarkMode={setDarkMode}
  />
);
}

export default App;
