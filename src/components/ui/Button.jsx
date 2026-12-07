
import React from "react";
import "./Button.css";

const Button = ({
  children,
  type = "button",
  variant = "primary",
  onClick,
  disabled = false
}) => {
  return (
    <button
      type={type}
      className={`custom-button ${variant}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;
