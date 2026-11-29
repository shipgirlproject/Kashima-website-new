import React from "react";

interface SettingsNumberInputProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}

export const SettingsNumberInput: React.FC<SettingsNumberInputProps> = ({
  value,
  onChange,
  min = 1,
  max = 999,
}) => {
  const handleDecrement = () => {
    if (value > min) onChange(value - 1);
  };

  const handleIncrement = () => {
    if (value < max) onChange(value + 1);
  };

  return (
   
    <div className="mt-3 flex items-center w-full bg-[#222327] rounded-lg overflow-hidden border border-transparent hover:border-[#35373c] transition-colors">
      
      <input
        type="number"
        min={min}
        max={max}
        value={value || ""}
        onChange={(e) => {
          const parsed = parseInt(e.target.value, 10);
          onChange(isNaN(parsed) ? min : parsed);
        }}
        className="flex-1 bg-transparent px-3 py-2 text-white outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
      />

      <div className="flex items-center border-l border-[#35373c]">
        <button
          type="button"
          onClick={handleDecrement}
          disabled={value <= min}
          className="px-3 py-2 text-white hover:bg-[#35373c] disabled:opacity-50 disabled:hover:bg-transparent transition-colors font-bold text-lg leading-none"
        >
          -
        </button>

        <button
          type="button"
          onClick={handleIncrement}
          disabled={value >= max}
          className="px-3 py-2 text-white hover:bg-[#35373c] disabled:opacity-50 disabled:hover:bg-transparent transition-colors font-bold text-lg leading-none border-l border-[#35373c]"
        >
          +
        </button>
      </div>

    </div>
  );
};