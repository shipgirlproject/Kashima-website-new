import React, { ReactNode } from "react";

interface SettingsCardProps {
  title?: string;
  children: ReactNode;
  className?: string;
}

export const SettingsCard: React.FC<SettingsCardProps> = ({
  title,
  children,
  className = "",
}) => (
  <div className={`p-4 bg-[#121214] rounded-lg ${className}`}>
    {title && (
      <label className="block text-sm font-medium mb-1">{title}</label>
    )}
    {children}
  </div>
);