import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, X } from "lucide-react";
import { useMusic } from "../../../context/MusicContext";
import MusicCompact from "./MusicCompact";
import MusicMobile from "./MusicMobile";
import { QueuePanel } from "../queue panel/QueuePanel";

export default function MusicPlayer() {
  const [isQueueOpen, setIsQueueOpen] = useState(true);
  const { now, isPlaying, setIsPlaying, next } = useMusic();

  return (
    <>
      <div className="hidden md:flex h-screen bg-[#121214] text-white flex-col overflow-hidden relative">
        <div className="flex-1 flex overflow-hidden relative">
          <div className="flex-1 flex flex-col relative">
            <div className="p-4 flex justify-between items-center shrink-0">
              <Link to="/dashboard" className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <ChevronLeft className="w-8 h-8" />
              </Link>
            </div>
            <div className="flex-1 flex items-center justify-center p-4">
              <h1 className="text-4xl text-white/5 font-bold select-none tracking-widest uppercase">Music Player</h1>
            </div>
          </div>

          <div className={`relative h-full bg-[#18181b] z-50 border-l border-white/10 shadow-2xl flex flex-col transition-all duration-300 ease-in-out ${isQueueOpen ? "translate-x-0 w-[400px] lg:w-[450px] opacity-100" : "translate-x-full w-0 opacity-0 overflow-hidden"}`}>
            <div className="p-6 flex flex-col h-full w-full">
              <div className="flex justify-between items-center mb-6 shrink-0">
                <h2 className="text-2xl font-bold">Queue</h2>
                <button onClick={() => setIsQueueOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 overflow-hidden">
                <QueuePanel />
              </div>
            </div>
          </div>
        </div>

        <div className="shrink-0 border-t border-white/10">
          <MusicCompact onToggleQueue={() => setIsQueueOpen(!isQueueOpen)} isQueueOpen={isQueueOpen} />
        </div>
      </div>

      <MusicMobile onToggleQueue={() => setIsQueueOpen(!isQueueOpen)} isQueueOpen={isQueueOpen} />

      {isQueueOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-black/50 text-white" onClick={() => setIsQueueOpen(false)}>
          <div className="absolute top-0 right-0 h-full w-full bg-[#18181b] text-white flex flex-col" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 flex justify-between items-center shrink-0">
              <h2 className="text-2xl font-bold">Queue</h2>
              <button onClick={() => setIsQueueOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors text-white">
                <X className="w-5 h-5 text-white" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-6 pb-6">
              <QueuePanel />
            </div>
          </div>
        </div>
      )}
    </>
  );
}