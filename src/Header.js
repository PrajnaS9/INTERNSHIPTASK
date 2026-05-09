import React from "react";
import ToggleButton from "./ToggleButton";

function Header({ theme, toggleTheme }) {
  return (
    <div>
      <h1>Welcome</h1>
      <ToggleButton theme={theme} toggleTheme={toggleTheme} />
    </div>
  );
}

export default Header;