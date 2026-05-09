import React, { useState } from "react";
import "./App.css";
import Header from "./Header";
import Dashboard from "./Dashboard";

function App() {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <div className={theme}>
      <Header theme={theme} toggleTheme={toggleTheme} />
      <Dashboard theme={theme} />
    </div>
  );
}

export default App;