export interface GuildSettings {
  guildId: string;
  general: { afk: boolean };
  welcomer: { channelId: string | null; message: string };
  logs: {
    moderationChannelId: string | null;
    guildChannelId: string | null;
    messageChannelId: string | null;
    memberChannelId: string | null;
  };
  suggestions: {
    channelId: string | null;
    approveEmoji: string;
    rejectEmoji: string;
  };
  starboard: {
    channelId: string | null;
    emoji: string;
    reactionCount: number;
  };
}

export type SettingsSection = Exclude<keyof GuildSettings, "guildId">;

export interface Channel {
  id: string;
  name: string;
  type: string;
}

export interface Server {
  id: string;
  name: string;
  icon: string | null;
}