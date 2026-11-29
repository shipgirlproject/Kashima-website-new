import { useState } from "react";
import { ListMusic, Volume2, Mic2, Play, Pause, SkipBack, SkipForward, Shuffle, Repeat } from "lucide-react";
import { useMusic } from "../../../context/MusicContext";
import { TrackInfo } from "./TrackInfo";
import { formatTime } from "../../../utils/formatTime";

interface Props {
  onToggleQueue: () => void;
  isQueueOpen: boolean;
}

export default function MusicCompact({ onToggleQueue, isQueueOpen }: Props) {
  const { now, isPlaying, currentTime, seekTo, setIsPlaying, next } = useMusic();
  const [showConnectionInfo, setShowConnectionInfo] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="w-full text-white px-4 py-3 border-t border-white/10 bg-black/50 backdrop-blur-md relative">
      <div className="flex items-center gap-4">
        
        {/* Track Info */}
        <div className="flex-1 min-w-0">
          <TrackInfo 
            variant="compact" 
            isPopoverOpen={showConnectionInfo}
            onTogglePopover={() => setShowConnectionInfo(!showConnectionInfo)}
            isHovered={isHovered}
            onHoverChange={setIsHovered}
          />
        </div>
        
        {/* Player Controls */}
        <div className="flex-[2] flex flex-col items-center justify-center min-w-0 max-w-[800px] mx-auto w-full">
          <div className="flex items-center justify-center gap-6 mb-2">
            <Shuffle size={16} className="cursor-pointer text-gray-400 hover:text-white" />
            <SkipBack size={20} className="cursor-pointer text-gray-400 hover:text-white fill-current" />
            <button onClick={() => setIsPlaying(!isPlaying)} className="w-9 h-9 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition-transform">
              {isPlaying ? <Pause size={18} className="fill-black" /> : <Play size={18} className="fill-black ml-0.5" />}
            </button>
            <SkipForward size={20} className="cursor-pointer text-gray-400 hover:text-white fill-current" onClick={next} />
            <Repeat size={16} className="cursor-pointer text-gray-400 hover:text-white" />
          </div>
          <div className="flex items-center w-full gap-2">
            <span className="text-[11px] text-gray-400 min-w-[30px] text-right shrink-0">
              {formatTime(now ? currentTime : 0)}
            </span>
            <input 
              type="range" 
              min="0" 
              max={now?.duration || 100} 
              value={now ? currentTime : 0} 
              onChange={(e) => seekTo(Number(e.target.value))}
              className="w-full accent-pink-500 h-1 cursor-pointer" 
            />
            <span className="text-[11px] text-gray-400 min-w-[30px] text-left shrink-0">
              {formatTime(now?.duration || 0)}
            </span>
          </div>
        </div>

        {/* Lyrics, Queue, Volume */}
        <div className="flex-1 flex items-center justify-end gap-3 min-w-0">
          <button className="text-gray-400 hover:text-white shrink-0"><Mic2 size={16} /></button>
          <button onClick={onToggleQueue} className={`transition-colors relative shrink-0 ${isQueueOpen ? "text-pink-500" : "text-gray-400 hover:text-white"}`}>
            <ListMusic size={16} />
            {isQueueOpen && <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-pink-500 rounded-full" />}
          </button>
          <div className="flex items-center gap-2 shrink-0">
            <Volume2 size={16} className="text-gray-400" />
            <input type="range" min="0" max="100" defaultValue="50" className="w-32 accent-pink-500 h-1 cursor-pointer hidden md:block" />
          </div>
        </div>
      </div>
    </div>
  );
}