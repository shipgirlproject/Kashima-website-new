import { createContext, useContext, useState, ReactNode } from "react";
import { GuildSettings, SettingsSection } from "../types/settings";
import { mockSettings } from "../data/mockData";

interface SettingsContextType {
  settings: GuildSettings;
  setSettings: React.Dispatch<React.SetStateAction<GuildSettings>>;
  updateSetting: <S extends SettingsSection, K extends keyof GuildSettings[S]>(
    section: S,
    key: K,
    value: GuildSettings[S][K]
  ) => void;
  saveSettings: () => Promise<void>;
  resetSettings: () => void;
  isDirty: boolean; 
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

const clone = (obj: any) => JSON.parse(JSON.stringify(obj));

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [originalSettings, setOriginalSettings] = useState<GuildSettings>(() => 
    clone(mockSettings)
  );

  const [settings, setSettings] = useState<GuildSettings>(() => 
    clone(mockSettings)
  );

  const isDirty = JSON.stringify(settings) !== JSON.stringify(originalSettings);

  const updateSetting: SettingsContextType["updateSetting"] = (section, key, value) => {
    setSettings((prev) => ({
      ...prev,
      [section]: { ...prev[section], [key]: value },
    }));
  };

  const saveSettings = async () => {
    console.log("Saving settings:", JSON.stringify(settings, null, 2));
    // todo: no api yet
    setOriginalSettings(clone(settings));
  };

  const resetSettings = () => {
    setSettings(clone(originalSettings)); 
  };

  return (
    <SettingsContext.Provider 
      value={{ 
        settings, 
        setSettings, 
        updateSetting, 
        saveSettings, 
        resetSettings,
        isDirty 
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error("useSettings must be used within a SettingsProvider");
  }
  return context;
}