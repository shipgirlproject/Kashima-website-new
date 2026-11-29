export type Track = {
  id: number;
  title: string;
  artist: string;
  duration: number;
  requestedBy: string;
  image?: string;
};

export interface MusicConnection {
  guildName: string;
  musicServerName: string;
  voiceChannelName: string;
}

export interface MusicState {
  now: Track | null;
  queue: Track[];
  isPlaying: boolean;
  currentTime: number;
  connection: MusicConnection;
}