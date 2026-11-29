import { useState } from "react";
import { Heart, ChevronUp, ChevronDown, Music } from "lucide-react";
import { useMusic } from "../../../context/MusicContext";

export type TrackInfoVariant = "compact" | "mobile";

interface Props {
  variant: TrackInfoVariant;
  isPopoverOpen?: boolean;
  onTogglePopover?: () => void;
  isHovered?: boolean;
  onHoverChange?: (hovered: boolean) => void;
}

export const TrackInfo = ({
  variant,
  isPopoverOpen,
  onTogglePopover,
  isHovered,
  onHoverChange,
}: Props) => {
  const { now, connection } = useMusic();
  const [isLiked, setIsLiked] = useState(false);

  const connectionInfo = (
    <div className="text-sm text-gray-400 space-y-1">
      <p>Guild Connected to: {connection.guildName}</p>
      <p>Music Server Connected to: {connection.musicServerName}</p>
      <p>Voice Connected to: {connection.voiceChannelName}</p>
    </div>
  );

  // Compact layout
  if (variant === "compact") {
    return (
      <div className="relative w-full min-w-0">
        <div className="flex items-center gap-4">
          {/* Album Cover / Placeholder */}
          <div
            className={`relative group shrink-0 ${now ? "cursor-pointer" : ""}`}
            onMouseEnter={() => now && onHoverChange?.(true)}
            onMouseLeave={() => now && onHoverChange?.(false)}
            onClick={now ? onTogglePopover : undefined}
          >
            {now ? (
              <>
                <img
                  src={now.image || "..."}
                  alt="Album Cover"
                  className="w-14 h-14 rounded-md object-cover shadow-lg"
                />
                {isHovered && (
                  <div className="absolute inset-0 bg-black/40 rounded-md transition-opacity flex items-start justify-end p-1">
                    {isPopoverOpen ? (
                      <ChevronDown size={20} className="text-white bg-black/80 rounded-full" />
                    ) : (
                      <ChevronUp size={20} className="text-white bg-black/80 rounded-full" />
                    )}
                  </div>
                )}
              </>
            ) : (
              <div className="w-14 h-14 rounded-md bg-[#222327] border border-[#35373c] flex items-center justify-center">
                <Music className="w-6 h-6 text-gray-500" />
              </div>
            )}
          </div>
          
          {/* Title / Artist */}
          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-2">
              <p className={`font-bold text-sm truncate ${now ? "hover:underline cursor-pointer" : "text-gray-300"}`}>
                {now ? now.title : "No track"}
              </p>
              {now && (
                <button
                  onClick={() => setIsLiked(!isLiked)}
                  className={`shrink-0 ${isLiked ? "text-pink-500" : "text-gray-400"}`}
                >
                  <Heart size={16} className={isLiked ? "fill-pink-500" : ""} />
                </button>
              )}
            </div>
            <p className={`text-xs truncate ${now ? "text-gray-400 hover:underline cursor-pointer" : "text-gray-500"}`}>
              {now ? now.artist : "Add a song to the queue to start listening"}
            </p>
          </div>
        </div>

        {/* Desktop view (compact) Pop out */}
        {now && isPopoverOpen && (
          <div className="absolute bottom-[100%] left-0 bg-[#18181b] p-4 w-[17rem] rounded-lg mb-8 border border-white/10 shadow-xl z-50">
            <img
              src={now.image || "..."}
              alt="Album Cover"
              className="w-[15rem] h-[15rem] rounded-lg object-cover"
            />
            <div className="mt-3">
              <h2 className="text-xl font-bold">{now.title}</h2>
              <p className="text-gray-400">{now.artist}</p>
            </div>
            <div className="pt-[1rem]">
              {connectionInfo}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Mobile layout
  if (!now) {
    return (
      <div className="flex flex-col items-center justify-center w-full py-10">
        <div className="w-[70vw] h-[70vw] max-w-[320px] max-h-[320px] rounded-lg bg-[#121214] border border-[#35373c] flex items-center justify-center mb-6 shadow-lg">
          <Music className="w-16 h-16 text-gray-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-300 mb-1">No track</h2>
        <p className="text-gray-500 text-sm text-center">Add a song to the queue to start listening</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center text-center">
      <img
        src={now.image || "..."}
        alt={now.title}
        className="w-[70vw] h-[70vw] max-w-[320px] max-h-[320px] rounded-lg object-cover shadow-lg mb-6"
      />

      {/* Connection Info */}
      <div className="pb-6">{connectionInfo}</div>
      
      {/* Title and Artist */}
      <div className="flex items-center gap-3 max-w-full">
        <h2 className="text-[clamp(1.5rem,4vw,2.5rem)] font-bold truncate">
          {now.title}
        </h2>
        <button
          onClick={() => setIsLiked(!isLiked)}
          className={`transition-colors shrink-0 ${isLiked ? "text-pink-500" : "text-gray-400"}`}
        >
          <Heart size={24} className={isLiked ? "fill-pink-500" : ""} />
        </button>
      </div>
      <p className="text-gray-400 text-[clamp(1rem,2.5vw,1.5rem)] truncate">
        {now.artist}
      </p>
    </div>
  );
};