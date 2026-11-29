import React from "react";
import { Music } from "lucide-react";
import { Track } from "../../types/music";

const coverColors = [
  "bg-rose-500/20 text-rose-300",
  "bg-sky-500/20 text-sky-300",
  "bg-violet-500/20 text-violet-300",
  "bg-emerald-500/20 text-emerald-300",
  "bg-amber-500/20 text-amber-300",
];

interface TrackCoverProps {
  track: Track;
  size: number;
}

export const TrackCover: React.FC<TrackCoverProps> = ({ track, size }) => {
  if (track.image) {
    return (
      <img
        src={track.image}
        alt=""
        style={{ width: size, height: size }}
        className="rounded-md object-cover shrink-0"
      />
    );
  }

  return (
    <div
      style={{ width: size, height: size }}
      className={`rounded-md flex items-center justify-center shrink-0 ${
        coverColors[track.id % coverColors.length]
      }`}
    >
      <Music className="w-1/2 h-1/2" />
    </div>
  );
};