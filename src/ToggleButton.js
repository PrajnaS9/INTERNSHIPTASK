import React from "react";

function ToggleButton({ theme, toggleTheme }) {
  return (
    <button onClick={toggleTheme}>
      {theme === "light" ? "Dark" : "Light"}
    </button>
  );
}

export default ToggleButton;