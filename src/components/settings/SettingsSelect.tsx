import React from "react";
import { Channel } from "../../types/settings";

interface SettingsSelectProps {
  value: string | null;
  channels: Channel[];
  onChange: (id: string | null) => void;
}

export const SettingsSelect: React.FC<SettingsSelectProps> = ({ value, channels, onChange }) => {
  return (
    <select
      value={value ?? ""}
      onChange={(e) => onChange(e.target.value || null)}
      className="mt-[1rem] w-full p-2 bg-[#222327] rounded-lg text-white hover:bg-[#35373c]"
    >
      <option value="">None (disabled)</option>
      {channels.map((c) => (
        <option key={c.id} value={c.id}>
          #{c.name}
        </option>
      ))}
    </select>
  );
};