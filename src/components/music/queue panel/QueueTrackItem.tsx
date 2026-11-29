import React from "react";
import { GripVertical, Play, X } from "lucide-react";
import { Track } from "../../../types/music";
import { TrackCover } from "../TrackCover";
import { UserAvatar } from "../UserAvatar";

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

interface QueueTrackItemProps {
  track: Track;
  index: number;
  isDragging: boolean;
  isOver: boolean;
  onDragStart: (e: React.DragEvent, index: number) => void;
  onDragOver: (e: React.DragEvent, index: number) => void;
  onDragLeave: () => void;
  onDrop: (e: React.DragEvent, index: number) => void;
  onDragEnd: () => void;
  onPlayNow: (index: number) => void;
  onRemove: (index: number) => void;
}

export const QueueTrackItem: React.FC<QueueTrackItemProps> = ({
  track,
  index,
  isDragging,
  isOver,
  onDragStart,
  onDragOver,
  onDragLeave,
  onDrop,
  onDragEnd,
  onPlayNow,
  onRemove,
}) => {
  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, index)}
      onDragOver={(e) => onDragOver(e, index)}
      onDragLeave={onDragLeave}
      onDrop={(e) => onDrop(e, index)}
      onDragEnd={onDragEnd}
      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl bg-[#222327] border transition-all ${
        isOver && !isDragging
          ? "border-pink-500"
          : "border-transparent hover:border-[#35373c]"
      } ${isDragging ? "opacity-50" : ""}`}
    >
      <GripVertical className="w-[18px] h-[18px] text-gray-500 cursor-grab shrink-0" />
      <TrackCover track={track} size={36} />
      
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate">{track.title}</p>
        <p className="text-xs text-gray-400 truncate">{track.artist}</p>
      </div>

      <UserAvatar name={track.requestedBy} />
      
      <span className="text-[13px] text-gray-400 min-w-[34px] text-right font-medium">
        {fmt(track.duration)}
      </span>

      <div className="flex gap-1">
        <button
          onClick={() => onPlayNow(index)}
          aria-label="Play now"
          className="w-8 h-8 rounded-lg bg-[#121214] border border-[#35373c] flex items-center justify-center hover:bg-[#35373c] hover:text-pink-500 transition-colors"
        >
          <Play className="w-4 h-4" />
        </button>
        <button
          onClick={() => onRemove(index)}
          aria-label="Remove from queue"
          className="w-8 h-8 rounded-lg bg-[#121214] border border-[#35373c] flex items-center justify-center hover:bg-[#35373c] hover:text-pink-500 hover:border-pink-500/50 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};