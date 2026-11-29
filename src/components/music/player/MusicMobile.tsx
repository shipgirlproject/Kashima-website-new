import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronUp, ListMusic, Volume2, Play, Pause, SkipBack, SkipForward, Repeat, Shuffle } from "lucide-react";
import { useMusic } from "../../../context/MusicContext";
import { TrackInfo } from "./TrackInfo";
import { formatTime } from "../../../utils/formatTime";

interface Props {
  onToggleQueue: () => void;
  isQueueOpen: boolean;
}

export default function MusicMobile({ onToggleQueue, isQueueOpen }: Props) {
  const { now, isPlaying, currentTime, seekTo, setIsPlaying, next, connection } = useMusic();
  const [showVolume, setShowVolume] = useState(false);

  return (
    <div className="md:hidden bg-black text-white flex flex-col justify-between min-h-screen relative">
      
      {/* Header */}
      <div className="pb-8 pl-8 pr-6 pt-4 flex items-center justify-between">
        <Link to="/dashboard">
          <ChevronLeft className="w-10 h-10" />
        </Link>
        <div className="flex items-center gap-2 flex-1 justify-end">
          {showVolume && (
            <input
              type="range"
              min="0"
              max="100"
              defaultValue="50"
              className="w-full max-w-[120px] accent-pink-500 h-1 cursor-pointer mr-2 animate-in fade-in slide-in-from-right-4 duration-200"
            />
          )}
          <button
            onClick={() => setShowVolume(!showVolume)}
            className={`p-2 transition-colors ${showVolume ? "text-pink-500" : "text-white hover:text-gray-300"}`}
          >
            <Volume2 className="w-6 h-6" />
          </button>
          <button
            onClick={onToggleQueue}
            className={`p-2 transition-colors ${isQueueOpen ? "text-pink-500" : "text-white hover:text-gray-300"}`}
          >
            <ListMusic className="w-7 h-7" />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col justify-center flex-grow px-4 pb-52">
        {/* Track Info */}
        <TrackInfo variant="mobile" />
      </div>

      {/* Controls Section */}
      <div className="fixed bottom-0 w-full bg-black left-0">
        {/* Progress Bar */}
        <div className="pt-6 px-6">
          <input 
            type="range" 
            className="w-full cursor-pointer accent-pink-500 h-1" 
            min="0" 
            max={now?.duration || 100} 
            value={now ? currentTime : 0} 
            onChange={(e) => seekTo(Number(e.target.value))}
          />
          <div className="flex justify-between text-[11px] text-gray-400 mt-1">
            <span>{formatTime(now ? currentTime : 0)}</span>
            <span>{formatTime(now?.duration || 0)}</span>
          </div>
        </div>

        {/* Manual Buttons */}
        <div className="flex justify-between items-center px-6 mt-4 gap-4">
          <Repeat className="w-6 h-6 shrink-0 text-gray-400 hover:text-white" />
          
          <button className="shrink-0 rounded-full outline outline-1 w-14 h-14 flex justify-center items-center text-white">
            <SkipBack className="w-6 h-6 text-white fill-white" />
          </button>
          
          <button
            className="shrink-0 rounded-full outline outline-1 w-14 h-14 flex justify-center items-center text-white"
            onClick={() => setIsPlaying(!isPlaying)}
          >
            {isPlaying ? <Pause className="w-8 h-8 fill-white" /> : <Play className="w-8 h-8 fill-white" />}
          </button>
          
          <button onClick={next} className="shrink-0 rounded-full outline outline-1 w-14 h-14 flex justify-center items-center text-white">
            <SkipForward className="w-6 h-6 text-white fill-white" />
          </button>
          
          <Shuffle className="w-6 h-6 shrink-0 text-gray-400 hover:text-white" />
        </div>

        {/* Lyrics Button */}
        <div className="flex justify-center p-6">
          <button className="flex flex-col items-center text-white">
            <ChevronUp className="w-6 h-6" />
            <span className="text-[clamp(0.875rem,2vw,1rem)]">Lyrics</span>
          </button>
        </div>
      </div>
    </div>
  );
}