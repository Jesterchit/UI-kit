import React from "react";
function Button({ children, onClick, type = "button", variant = "primary", className = "" }) {
  return (
    <button
      type={type}
      className={`button button-${variant} ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default Button;