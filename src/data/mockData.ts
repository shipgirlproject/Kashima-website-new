import { GuildSettings, Channel } from "../types/settings";

export const mockSettings: GuildSettings = {
  guildId: "123456789012345678",
  general: {
    afk: true,
  },
  welcomer: {
    channelId: "111111111111111111",
    message: "Welcome to the server!",
  },
  logs: {
    moderationChannelId: "222222222222222222",
    guildChannelId: "333333333333333333",
    messageChannelId: "444444444444444444",
    memberChannelId: "555555555555555555",
  },
  suggestions: {
    channelId: "666666666666666666",
    approveEmoji: "✅",
    rejectEmoji: "❎",
  },
  starboard: {
    channelId: "777777777777777777",
    emoji: "⭐",
    reactionCount: 3,
  },
};

export const mockChannels: Channel[] = [
  { id: "111111111111111111", name: "welcome", type: "text" },
  { id: "222222222222222222", name: "mod-logs", type: "text" },
  { id: "333333333333333333", name: "guild-logs", type: "text" },
  { id: "444444444444444444", name: "message-logs", type: "text" },
  { id: "555555555555555555", name: "member-logs", type: "text" },
  { id: "666666666666666666", name: "suggestions", type: "text" },
  { id: "777777777777777777", name: "starboard", type: "text" },
  { id: "888888888888888888", name: "general", type: "text" },
];

export const mockServers = [
  {
    id: "123456789012345678",
    name: "ShipGirls Community",
    icon: "null",
  },
  {
    id: "987654321098765432",
    name: "Day Dream Cafe",
    icon: null,
  },
  {
    id: "111222333444555666",
    name: "Server 1",
    icon: null,
  },
  {
    id: "111222333444555666",
    name: "Server 1",
    icon: null,
  },
  {
    id: "111222333444555666",
    name: "Server 1",
    icon: null,
  },
  {
    id: "111222333444555666",
    name: "Server 1",
    icon: null,
  },
  {
    id: "111222333444555666",
    name: "Server 1",
    icon: null,
  },
  {
    id: "111222333444555666",
    name: "Server 1",
    icon: null,
  },
  {
    id: "111222333444555666",
    name: "Server 1",
    icon: null,
  },
  {
    id: "111222333444555666",
    name: "Server 1",
    icon: null,
  },
];