import React, { createContext, useContext, useState, useEffect, useCallback, useRef, ReactNode } from "react";
import { Track, MusicState, MusicConnection } from "../types/music";
import { mockMusicState } from "../data/mockMusic";

interface MusicContextType extends Omit<MusicState, "currentTime"> {
  currentTime: number;
  seekTo: (time: number) => void;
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
  const [currentTime, setCurrentTime] = useState(0);
  const [connection, setConnection] = useState<MusicConnection>(mockMusicState.connection);

  useEffect(() => {
    if (!isPlaying || !now) return;

    const interval = setInterval(() => {
      setCurrentTime((prev) => {
        if (prev >= now.duration) {
          if (queue.length > 0) {
            setNow(queue[0]);
            setQueue(queue.slice(1));
          } else {
            setNow(null);
            setIsPlaying(false);
          }
          return 0;
        }
        return prev + 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isPlaying, now, queue]);

  useEffect(() => {
    setCurrentTime(0);
  }, [now?.id]);

  const seekTo = useCallback((time: number) => {
    if (now && time >= 0 && time <= now.duration) {
      setCurrentTime(time);
    }
  }, [now]);

  const next = () => {
    setCurrentTime(0);
    if (queue.length) {
      setNow(queue[0]);
      setQueue(queue.slice(1));
    } else {
      setNow(null);
    }
  };

  const playNow = (index: number) => {
    setCurrentTime(0);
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
      currentTime,
      seekTo,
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