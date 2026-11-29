import React, { useState } from "react";
import { Trash2 } from "lucide-react";
import { Track } from "../../../types/music";
import { QueueTrackItem } from "./QueueTrackItem";

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

interface QueueUpNextProps {
  queue: Track[];
  onPlayNow: (index: number) => void;
  onRemove: (index: number) => void;
  onClearQueue: () => void;
  onReorder: (from: number, to: number) => void;
}

export const QueueUpNext: React.FC<QueueUpNextProps> = ({
  queue,
  onPlayNow,
  onRemove,
  onClearQueue,
  onReorder,
}) => {
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [overIndex, setOverIndex] = useState<number | null>(null);

  const total = queue.reduce((sum, t) => sum + t.duration, 0);

  const handleDrop = (e: React.DragEvent, to: number) => {
    e.preventDefault();
    if (dragIndex === null) return;
    onReorder(dragIndex, to);
    setDragIndex(null);
    setOverIndex(null);
  };

  return (
    <>
      <div className="flex justify-between items-center mb-3">
        <div>
          <span className="text-sm font-semibold text-gray-200">Up next</span>
          {queue.length > 0 && (
            <span className="text-[13px] text-gray-400 ml-2">
              {queue.length} {queue.length === 1 ? "track" : "tracks"} • {fmt(total)}
            </span>
          )}
        </div>
        <button
          onClick={onClearQueue}
          className="h-8 px-3 rounded-lg bg-[#222327] hover:bg-[#35373c] border border-[#35373c] text-[13px] flex items-center gap-1.5 transition-colors hover:text-pink-500"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Clear
        </button>
      </div>

      <div className="flex-1 overflow-y-auto pr-1">
        {queue.length === 0 ? (
          <div className="bg-[#1a1a1e] border border-dashed border-[#35373c] rounded-xl p-8 text-center">
            <p className="text-[15px] font-medium text-gray-300">Your queue is empty</p>
            <p className="text-[13px] text-gray-500 mt-1">
              Paste a link above to start building it.
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {queue.map((track, i) => (
              <QueueTrackItem
                key={track.id}
                track={track}
                index={i}
                isDragging={dragIndex === i}
                isOver={overIndex === i}
                onDragStart={(e, idx) => {
                  setDragIndex(idx);
                  e.dataTransfer.effectAllowed = "move";
                  e.dataTransfer.setData("text/plain", "x");
                }}
                onDragOver={(e, idx) => {
                  if (dragIndex === null) return;
                  e.preventDefault();
                  setOverIndex(idx);
                }}
                onDragLeave={() => setOverIndex(null)}
                onDrop={handleDrop}
                onDragEnd={() => {
                  setDragIndex(null);
                  setOverIndex(null);
                }}
                onPlayNow={onPlayNow}
                onRemove={onRemove}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
};