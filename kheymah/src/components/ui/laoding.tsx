import React from "react";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  color?: "primary" | "secondary" | "white";
  className?: string;
}
 
const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = "md",
  color = "primary",
  className = "",
}) => {
  const sizeClasses = {
    sm: "h-4 w-4 border-2",
    md: "h-8 w-8 border-4",
    lg: "h-12 w-12 border-4",
  };

  const colorClasses = {
    primary: "border-t-blue-500 border-r-blue-500 border-b-blue-500",
    secondary: "border-t-cyan-600 border-r-cyan-600 border-b-cyan-600",
    white: "border-t-white border-r-white border-b-white",
  };

  return (
    <div
      className={`inline-block animate-spin rounded-full border-l-transparent ${sizeClasses[size]} ${colorClasses[color]} ${className}`}
      role="status"
    >
      <span className="sr-only">Loading...</span>
    </div>
  );
};

export default LoadingSpinner;