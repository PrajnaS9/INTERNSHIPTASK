import React from "react";

function Content({ theme }) {
  return (
    <div>
      <p>
        {theme === "dark"
          ? "Dark Mode is active"
          : "Light Mode is active"}
      </p>
    </div>
  );
}

export default Content;