import React from "react";

const Button = ({
  children,
  variant = "primary", // primary, secondary, accent, neutral, info, success, warning, error
  size = "md", // sm, md, lg
  icon: Icon, // React icon component
  iconPosition = "left", // left or right
  loading = false,
  disabled = false,
  onClick,
  className = "",
  ...props
}) => {
  // Base styles
  const baseStyles =
    "inline-flex items-center justify-center font-semibold rounded-sm transition focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";

  // Size styles
  const sizeStyles = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-5 py-2.5 text-base",
    lg: "px-7 py-3 text-lg",
  };

  // Variant styles mapped to your theme colors (using CSS variables)
  const variantStyles = {
    primary:
      "bg-primary text-primary-content hover:bg-primary/90 focus:ring-primary",
    secondary:
      "bg-secondary text-secondary-content hover:bg-secondary/90 focus:ring-secondary",
    accent: "bg-accent text-accent-content hover:bg-accent/90 focus:ring-accent",
    neutral:
      "bg-neutral text-neutral-content hover:bg-neutral/90 focus:ring-neutral",
    info: "bg-info text-info-content hover:bg-info/90 focus:ring-info",
    success:
      "bg-success text-success-content hover:bg-success/90 focus:ring-success",
    warning:
      "bg-warning text-warning-content hover:bg-warning/90 focus:ring-warning",
    error: "bg-error text-error-content hover:bg-error/90 focus:ring-error",
  };

  // Icon margin class
  const iconMargin =
    iconPosition === "left" ? "mr-2" : iconPosition === "right" ? "ml-2" : "";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseStyles} ${sizeStyles[size]} ${
        variantStyles[variant]
      } ${className} relative overflow-hidden`}
      {...props}
    >
      {/* Loading spinner (simple) */}
      {loading && (
        <svg
          className="animate-spin h-5 w-5 absolute left-4"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            strokeWidth="4"
            stroke="currentColor"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8v8z"
          />
        </svg>
      )}

      {/* Icon on left */}
      {Icon && iconPosition === "left" && !loading && (
        <Icon className={`${iconMargin} h-5 w-5`} aria-hidden="true" />
      )}

      {/* Button Text */}
      <span className={loading ? "opacity-0" : ""}>{children}</span>

      {/* Icon on right */}
      {Icon && iconPosition === "right" && !loading && (
        <Icon className={`${iconMargin} h-5 w-5`} aria-hidden="true" />
      )}

      {/* Motion effect on hover - subtle scale */}
      <style>{`
        button:hover:not(:disabled) {
          transform: scale(1.05);
          transition: transform 0.2s ease-in-out;
        }
        button:focus:not(:disabled) {
          box-shadow: 0 0 0 3px var(--color-primary-content);
        }
      `}</style>
    </button>
  );
};

export default Button;