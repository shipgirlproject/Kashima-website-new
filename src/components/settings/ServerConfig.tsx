import React from "react";
import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useSettings } from "../../context/SettingsContext";
import { useEmoji } from "../../context/EmojiContext";
import { mockChannels, mockServers } from "../../data/mockData";
import { 
  SettingsSection,
  SettingsCard, 
  SettingsField, 
  EmojiPickerField, 
  SettingsInput, 
  SettingsNumberInput,
  SettingsDropdown,
  FloatingActionBar,
} from "./index";

interface ServerConfigProps {
  serverId: string;
}

export const ServerConfig: React.FC<ServerConfigProps> = ({ serverId }) => {
  const navigate = useNavigate();
  const selectedServer = mockServers.find((s) => s.id === serverId);
  
  const {
    starboardPickerRef,
    suggestionNonPickerRef,
    suggestionApprovePickerRef,
  } = useEmoji();

  const { settings, updateSetting, saveSettings, resetSettings, isDirty } = useSettings();
  const channels = mockChannels;

  return (
    <div className="mt-[3rem] p-6 pb-24 text-gray-900 dark:text-white max-w-full overflow-hidden">
      {selectedServer && (
        <>
          <div className="flex items-center gap-3 mb-4">
            <button
              onClick={() => navigate("/dashboard")}
              className="flex-shrink-0 h-12  text-gray-400 hover:text-white transition-all duration-200 flex items-center justify-center"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full overflow-hidden bg-[#2b2d31] flex items-center justify-center">
                {selectedServer.icon && selectedServer.icon !== "null" ? (
                  <img
                    src={selectedServer.icon}
                    alt={selectedServer.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-sm font-semibold text-gray-400">
                    {selectedServer.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase()
                      .slice(0, 2)}
                  </span>
                )}
              </div>
              <div>
                <p className="text-sm text-gray-400">Editing</p>
                <p className="font-semibold">{selectedServer.name}</p>
              </div>
            </div>
          </div>

          <h1 className="text-3xl font-bold mb-6">Configuration Settings</h1>

          <SettingsSection title="General Settings">
            <SettingsCard className="flex justify-between items-center">
              <span>AFK Interactions</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  checked={settings.general.afk}
                  onChange={() =>
                    updateSetting("general", "afk", !settings.general.afk)
                  }
                />
                <div className="w-11 h-6 bg-[#1a1a1e] rounded-full peer peer-checked:after:translate-x-full after:absolute after:top-1 after:left-1 after:bg-white after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#5765f2]" />
              </label>
            </SettingsCard>
          </SettingsSection>

          <SettingsSection title="Welcomer Settings">
            <SettingsCard title="Welcome Message">
              <SettingsDropdown
                value={settings.welcomer.channelId}
                channels={channels}
                onChange={(id) => updateSetting("welcomer", "channelId", id)}
              />
              <SettingsInput
                type="text"
                value={settings.welcomer.message}
                onChange={(e) =>
                  updateSetting("welcomer", "message", e.target.value)
                }
              />
            </SettingsCard>
          </SettingsSection>

          <SettingsSection title="Moderation Logs">
            <SettingsCard title="Moderation Logs">
              <SettingsDropdown
                value={settings.logs.moderationChannelId}
                channels={channels}
                onChange={(id) => updateSetting("logs", "moderationChannelId", id)}
              />
            </SettingsCard>
            <SettingsCard title="Guild Logs">
              <SettingsDropdown
                value={settings.logs.guildChannelId}
                channels={channels}
                onChange={(id) => updateSetting("logs", "guildChannelId", id)}
              />
            </SettingsCard>
            <SettingsCard title="Message Logs">
              <SettingsDropdown
                value={settings.logs.messageChannelId}
                channels={channels}
                onChange={(id) => updateSetting("logs", "messageChannelId", id)}
              />
            </SettingsCard>
            <SettingsCard title="Member Logs">
              <SettingsDropdown
                value={settings.logs.memberChannelId}
                channels={channels}
                onChange={(id) => updateSetting("logs", "memberChannelId", id)}
              />
            </SettingsCard>
          </SettingsSection>

          <SettingsSection title="Suggestion Settings">
            <SettingsCard title="Suggestion Channel">
              <SettingsDropdown
                value={settings.suggestions.channelId}
                channels={channels}
                onChange={(id) => updateSetting("suggestions", "channelId", id)}
              />

              <SettingsField label="Reaction Emojis">
                <div className="grid grid-cols-2 gap-4 mt-2">
                  <EmojiPickerField
                    pickerId="suggestionEmojiApprove"
                    pickerRef={suggestionApprovePickerRef}
                    value={settings.suggestions.approveEmoji}
                    onChange={(emoji) =>
                      updateSetting("suggestions", "approveEmoji", emoji)
                    }
                  />
                  <EmojiPickerField
                    pickerId="suggestionEmojiNo"
                    pickerRef={suggestionNonPickerRef}
                    value={settings.suggestions.rejectEmoji}
                    onChange={(emoji) =>
                      updateSetting("suggestions", "rejectEmoji", emoji)
                    }
                    offsetClassName="ml-[-3rem]"
                  />
                </div>
              </SettingsField>
            </SettingsCard>
          </SettingsSection>

          <SettingsSection title="Starboard Settings">
            <SettingsCard title="Starboard Channel">
              <SettingsDropdown
                value={settings.starboard.channelId}
                channels={channels}
                onChange={(id) => updateSetting("starboard", "channelId", id)}
              />

              <SettingsField label="Reaction Emoji">
                <EmojiPickerField
                  pickerId="starboardEmoji"
                  pickerRef={starboardPickerRef}
                  value={settings.starboard.emoji}
                  onChange={(emoji) => updateSetting("starboard", "emoji", emoji)}
                />
              </SettingsField>

              <SettingsField label="Reaction Count">
                <SettingsNumberInput
                  min={1}
                  value={settings.starboard.reactionCount}
                  onChange={(val) =>
                    updateSetting("starboard", "reactionCount", val)
                  }
                />
              </SettingsField>
            </SettingsCard>
          </SettingsSection>

          {isDirty && (
            <FloatingActionBar 
              onSave={saveSettings} 
              onReset={resetSettings} 
            />
          )}
        </>
      )}
    </div>
  );
};
