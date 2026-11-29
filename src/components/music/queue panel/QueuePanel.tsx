import React, { useState } from "react";
import { Plus } from "lucide-react";
import { useMusic } from "../../../context/MusicContext";
import { QueueNowPlaying } from "./QueueNowPlaying";
import { QueueUpNext } from "./QueueUpNext";

export const QueuePanel: React.FC = () => {
  const { now, queue, next, playNow, removeTrack, addTrack, clearQueue, reorderQueue } = useMusic();
  const [input, setInput] = useState("");
  const [error, setError] = useState("");

  const handleAdd = () => {
    const v = input.trim();
    if (!v) {
      setError("Paste a link");
      return;
    }
    
    addTrack({
      id: Date.now(), 
      title: v,
      artist: "Unknown",
      duration: 200,
      requestedBy: "You",
    });
    
    setInput("");
    setError("");
  };

  return (
    <div className="w-full text-white rounded-xl flex flex-col h-full">
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            setError("");
          }}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
          placeholder="Paste link or search..."
          className="flex-1 min-w-0 h-10 px-3 rounded-lg bg-[#222327] border border-transparent hover:border-[#35373c] focus:border-pink-500 text-sm placeholder:text-gray-400 outline-none transition-colors"
        />
        <button
          onClick={handleAdd}
          className="h-10 px-4 rounded-lg bg-pink-500 hover:bg-pink-600 text-sm font-medium flex items-center gap-1 transition-colors text-white"
        >
          <Plus className="w-4 h-4" />
          Add
        </button>
      </div>
      <p className="text-[13px] text-red-400 mt-1.5 mb-3 min-h-[18px]">{error}</p>

      <QueueNowPlaying now={now} onNext={next} />

      <QueueUpNext
        queue={queue}
        onPlayNow={playNow}
        onRemove={removeTrack}
        onClearQueue={clearQueue}
        onReorder={reorderQueue}
      />
    </div>
  );
};