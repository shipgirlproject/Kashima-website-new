import { Play, Pause, SkipBack, SkipForward, Shuffle, Repeat } from "lucide-react";
import { useMusic } from "../../../context/MusicContext";

export type PlaybackVariant = "compact" | "mobile";

interface PlaybackControlsProps {
  variant: PlaybackVariant;
}

const SkipButton = ({
  direction,
  variant,
  onClick,
}: {
  direction: "back" | "forward";
  variant: PlaybackVariant;
  onClick?: () => void;
}) => {
  const Icon = direction === "back" ? SkipBack : SkipForward;
  const isMobile = variant === "mobile";

  if (isMobile) {
    return (
      <button
        onClick={onClick}
        className="shrink-0 rounded-full outline outline-1 w-14 h-14 flex items-center justify-center text-white"
        aria-label={`Skip ${direction}`}
      >
        <Icon className="w-6 h-6 text-white fill-white" />
      </button>
    );
  }

  return (
    <Icon
      size={20}
      onClick={onClick}
      className="shrink-0 cursor-pointer text-gray-400 hover:text-white fill-current"
    />
  );
};

const ToggleButton = ({ variant }: { variant: PlaybackVariant }) => {
  const { isPlaying, setIsPlaying } = useMusic();
  const isMobile = variant === "mobile";

  return (
    <button
      onClick={() => setIsPlaying(!isPlaying)}
      className={`shrink-0 rounded-full flex items-center justify-center transition-transform ${
        isMobile
          ? "outline outline-1 w-14 h-14 text-white"
          : "w-9 h-9 bg-white text-black hover:scale-105"
      }`}
    >
      {isPlaying ? (
        <Pause
          size={isMobile ? 32 : 18}
          className={isMobile ? "fill-white" : "fill-black"}
        />
      ) : (
        <Play
          size={isMobile ? 32 : 18}
          className={isMobile ? "fill-white" : "fill-black ml-0.5"}
        />
      )}
    </button>
  );
};

export const PlaybackControls = ({ variant }: PlaybackControlsProps) => {
  const { next } = useMusic();
  const isMobile = variant === "mobile";
  const iconSize = isMobile ? 24 : 16;

  return (
    <div
      className={`flex items-center ${
        isMobile ? "justify-between w-full gap-4" : "justify-center gap-6"
      }`}
    >
      <Shuffle
        size={iconSize}
        className="shrink-0 cursor-pointer text-gray-400 hover:text-white"
      />

      <SkipButton direction="back" variant={variant} />

      <ToggleButton variant={variant} />

      <SkipButton direction="forward" variant={variant} onClick={next} />

      <Repeat
        size={iconSize}
        className="shrink-0 cursor-pointer text-gray-400 hover:text-white"
      />
    </div>
  );
};