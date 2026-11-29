import React, { ReactNode } from "react";

interface SettingsSectionProps {
  title: string;
  children: ReactNode;
}

export const SettingsSection = ({ title, children }: SettingsSectionProps) => (
  <section>
    <h2 className="text-xl font-semibold mb-4">{title}</h2>
    <div className="relative w-full mb-12">
      <div className="h-[1px] bg-[#222327]" />
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
      {children}
    </div>
  </section>
);