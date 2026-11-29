import React from "react";
import { Music, SkipForward } from "lucide-react";
import { Track } from "../../../types/music";
import { TrackCover } from "../TrackCover";
import { UserAvatar } from "../UserAvatar";

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

interface QueueNowPlayingProps {
  now: Track | null;
  onNext: () => void;
}

export const QueueNowPlaying: React.FC<QueueNowPlayingProps> = ({ now, onNext }) => {
  return (
    <div className="bg-[#222327] rounded-xl p-3 mb-6 flex items-center gap-3 border border-transparent hover:border-[#35373c] transition-colors">
      {now ? (
        <TrackCover track={now} size={56} />
      ) : (
        <div className="w-14 h-14 rounded-md bg-[#1a1a1e] flex items-center justify-center shrink-0 text-gray-500">
          <Music className="w-6 h-6" />
        </div>
      )}
      
      <div className="flex-1 min-w-0">
        <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-1">
          Now playing
        </p>
        <p className="text-base font-medium truncate">
          {now ? now.title : "Nothing playing"}
        </p>
        
        <div className="flex items-center gap-2 text-[13px] text-gray-400 mt-1">
          {now ? (
            <>
              <span className="truncate">{now.artist} • {fmt(now.duration)}</span>
              <div className="flex items-center gap-1.5 text-xs text-gray-400 bg-[#121214] border border-[#35373c] pl-1 pr-2.5 py-1 rounded-full shrink-0">
                <UserAvatar name={now.requestedBy} />
                <span>{now.requestedBy}</span>
              </div>
            </>
          ) : (
            <span>Add a song to get started.</span>
          )}
        </div>
      </div>

      <button
        onClick={onNext}
        aria-label="Skip track"
        className="w-10 h-10 rounded-lg bg-[#121214] border border-[#35373c] flex items-center justify-center hover:bg-[#35373c] hover:text-pink-500 transition-colors shrink-0"
      >
        <SkipForward className="w-[18px] h-[18px]" />
      </button>
    </div>
  );
};