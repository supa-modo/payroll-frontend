import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: "none" | "sm" | "md" | "lg";
  title?: string;
  subtitle?: string;
  headerAction?: React.ReactNode;
}

const paddingClasses = {
  none: "",
  sm: "p-4",
  md: "p-5",
  lg: "p-6",
};

const Card: React.FC<CardProps> = ({
  children,
  className = "",
  padding = "md",
  title,
  subtitle,
  headerAction,
}) => {
  return (
    <div
      className={`bg-white rounded-xl shadow-sm border border-slate-200 ${className}`}
    >
      {(title || headerAction) && (
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            {title && (
              <h3 className="text-lg font-semibold text-slate-800">{title}</h3>
            )}
            {subtitle && (
              <p className="text-sm text-slate-500 mt-0.5">{subtitle}</p>
            )}
          </div>
          {headerAction && <div>{headerAction}</div>}
        </div>
      )}
      <div className={paddingClasses[padding]}>{children}</div>
    </div>
  );
};

export default Card;
