import React, { ReactNode } from "react";

interface SettingsFieldProps {
  label: string;
  children: ReactNode;
  className?: string;
}

export const SettingsField: React.FC<SettingsFieldProps> = ({
  label,
  children,
  className = "mt-3",
}) => (
  <div className={className}>
    <label className="block text-sm font-medium mb-1">{label}</label>
    {children}
  </div>
);

