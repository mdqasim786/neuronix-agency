import { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  size?: "default" | "sm" | "lg";
}

const maxWidths = {
  sm: "max-w-3xl",
  default: "max-w-6xl",
  lg: "max-w-7xl",
};

export default function Container({ children, className = "", size = "default" }: ContainerProps) {
  return (
    <div className={`${maxWidths[size]} mx-auto px-6 relative z-10 ${className}`}>
      {children}
    </div>
  );
}
