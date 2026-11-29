import { createContext, useContext, useState, useRef, useEffect, ReactNode } from "react";

interface EmojiContextType {
  activeEmojiPicker: string | null;
  handleEmojiPickerToggle: (picker: string) => void;
  closeEmojiPicker: () => void;
  starboardPickerRef: React.RefObject<HTMLDivElement>;
  suggestionApprovePickerRef: React.RefObject<HTMLDivElement>;
  suggestionNonPickerRef: React.RefObject<HTMLDivElement>;
}

const EmojiContext = createContext<EmojiContextType | undefined>(undefined);

export function EmojiProvider({ children }: { children: ReactNode }) {
  const [activeEmojiPicker, setActiveEmojiPicker] = useState<string | null>(null);

  const starboardPickerRef = useRef<HTMLDivElement>(null!);
  const suggestionApprovePickerRef = useRef<HTMLDivElement>(null!);
  const suggestionNonPickerRef = useRef<HTMLDivElement>(null!);

  const handleEmojiPickerToggle = (picker: string) => {
    setActiveEmojiPicker((prev) => (prev === picker ? null : picker));
  };

  const closeEmojiPicker = () => setActiveEmojiPicker(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;
      if (
        starboardPickerRef.current?.contains(target) ||
        suggestionApprovePickerRef.current?.contains(target) ||
        suggestionNonPickerRef.current?.contains(target)
      ) {
        return;
      }
      setActiveEmojiPicker(null);
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <EmojiContext.Provider
      value={{
        activeEmojiPicker,
        handleEmojiPickerToggle,
        closeEmojiPicker,
        starboardPickerRef,
        suggestionApprovePickerRef,
        suggestionNonPickerRef,
      }}
    >
      {children}
    </EmojiContext.Provider>
  );
}

export function useEmoji() {
  const context = useContext(EmojiContext);
  if (!context) {
    throw new Error("useEmoji must be used within an EmojiProvider");
  }
  return context;
}