import React, { ReactNode } from "react";

export const SettingsPage = ({ children }: { children: ReactNode }) => (
  <div className="p-6 text-gray-900 dark:text-white">
    {children}
  </div>
);