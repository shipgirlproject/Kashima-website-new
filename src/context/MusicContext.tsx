import React, { createContext, useContext, useState, ReactNode } from "react";
import { Track, MusicState, MusicConnection } from "../types/music";
import { mockMusicState } from "../data/mockMusic";

interface MusicContextType extends MusicState {
  setIsPlaying: (val: boolean) => void;
  next: () => void;
  playNow: (index: number) => void;
  removeTrack: (index: number) => void;
  addTrack: (track: Track) => void;
  clearQueue: () => void;
  reorderQueue: (from: number, to: number) => void;
}

const MusicContext = createContext<MusicContextType | undefined>(undefined);

export const MusicProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [now, setNow] = useState<Track | null>(mockMusicState.now);
  const [queue, setQueue] = useState<Track[]>(mockMusicState.queue);
  const [isPlaying, setIsPlaying] = useState(mockMusicState.isPlaying);
  const [connection, setConnection] = useState<MusicConnection>(mockMusicState.connection);

  const next = () => {
    if (queue.length) {
      setNow(queue[0]);
      setQueue(queue.slice(1));
    } else {
      setNow(null);
    }
  };

  const playNow = (index: number) => {
    setNow(queue[index]);
    setQueue(queue.filter((_, i) => i !== index));
  };

  const removeTrack = (index: number) => setQueue(queue.filter((_, i) => i !== index));
  
  const addTrack = (track: Track) => { 
    if (!now) setNow(track); 
    else setQueue([...queue, track]); 
  };
  
  const clearQueue = () => setQueue([]);
  
  const reorderQueue = (from: number, to: number) => {
    const copy = [...queue];
    const [moved] = copy.splice(from, 1);
    copy.splice(to, 0, moved);
    setQueue(copy);
  };

  return (
    <MusicContext.Provider value={{
      now, 
      queue, 
      isPlaying, 
      connection,
      setIsPlaying,
      next, 
      playNow, 
      removeTrack, 
      addTrack, 
      clearQueue, 
      reorderQueue
    }}>
      {children}
    </MusicContext.Provider>
  );
};

export const useMusic = () => {
  const context = useContext(MusicContext);
  if (!context) throw new Error("useMusic must be used within MusicProvider");
  return context;
};