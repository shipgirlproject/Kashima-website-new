import { MusicState } from "../types/music";

export const mockMusicState: MusicState = {
  isPlaying: true,
  currentTime: 45,
  connection: {
    guildName: "ShipGirls Community",
    musicServerName: "server1",
    voiceChannelName: "Music",
  },
  now: {
    id: 0,
    title: "Selfish Machines",
    artist: "Pierce The Veil",
    duration: 175,
    requestedBy: "elikajiwara",
    image: "https://img.youtube.com/vi/P-1p-awnal8/hqdefault.jpg",
  },
  queue: [
    { 
      id: 1, 
      title: "Devils Never Cry", 
      artist: "Devil May Cry 3 (OST)", 
      duration: 235, 
      requestedBy: "Yanga", 
      image: "https://img.youtube.com/vi/xti_6Bzpa8A/hqdefault.jpg" 
    },
    { 
      id: 2, 
      title: "Clush", 
      artist: "Isles & Glaciers", 
      duration: 211, 
      requestedBy: "Keitanyan", 
      image: "https://img.youtube.com/vi/ZkPiMWOujbI/hqdefault.jpg" 
    },
    { 
      id: 3, 
      title: "Creep", 
      artist: "Radiohead", 
      duration: 222, 
      requestedBy: "Hunniphile", 
      image: "https://img.youtube.com/vi/XFkzRNyygfk/maxresdefault.jpg" 
    },
    { 
      id: 4, 
      title: "White Noise", 
      artist: "Erra", 
      duration: 229, 
      requestedBy: "Yanga", 
      image: "https://img.youtube.com/vi/80ml_O1iPAE/hqdefault.jpg" 
    },
  ],
};