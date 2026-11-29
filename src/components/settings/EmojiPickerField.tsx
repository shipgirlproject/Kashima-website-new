import React, { RefObject } from "react";
import Picker from "@emoji-mart/react";
import { useEmoji } from "../../context/EmojiContext";

interface EmojiPickerFieldProps {
  pickerId: string;
  value: string;
  onChange: (emoji: string) => void;
  pickerRef: RefObject<HTMLDivElement>;
  offsetClassName?: string;
}

export const EmojiPickerField: React.FC<EmojiPickerFieldProps> = ({
  pickerId,
  value,
  onChange,
  pickerRef,
  offsetClassName = "ml-[-2.5rem]",
}) => {
  const { activeEmojiPicker, handleEmojiPickerToggle, closeEmojiPicker } =
    useEmoji();

  return (
    <div className="relative" ref={pickerRef}>
      <button
        type="button"
        onClick={() => handleEmojiPickerToggle(pickerId)}
        className="mt-3 w-full px-3 py-2 bg-[#222327] rounded-lg text-white border border-transparent hover:border-[#35373c] transition-colors flex items-center justify-between outline-none"
      >
        <span>{value}</span>
      </button>

      {activeEmojiPicker === pickerId && (
        <div
          className={`absolute z-50 mt-[-30rem] ${offsetClassName} bg-[#121214] shadow-lg rounded-lg p-2`}
        >
          <Picker
            theme="dark"
            onEmojiSelect={(emoji: { native: string }) => {
                onChange(emoji.native);
                closeEmojiPicker();
            }}
            />
        </div>
      )}
    </div>
  );
};