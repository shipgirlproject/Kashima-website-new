import React, { InputHTMLAttributes } from "react";

interface SettingsInputProps extends InputHTMLAttributes<HTMLInputElement> {}

export const SettingsInput: React.FC<SettingsInputProps> = ({ className = "", ...props }) => {
  return (
    <input
      {...props}
      className={`mt-3 w-full px-3 py-2 bg-[#222327] rounded-lg text-white border border-transparent hover:border-[#35373c] outline-none transition-colors ${className}`}
    />
  );
};