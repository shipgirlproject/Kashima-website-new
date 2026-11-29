import React from "react";

interface FloatingActionBarProps {
  message?: string;
  onSave: () => void;
  onReset: () => void;
}

export const FloatingActionBar: React.FC<FloatingActionBarProps> = ({
  message = "Don't forget to save your changes!",
  onSave,
  onReset,
}) => {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-xl flex justify-between items-center p-2 bg-[#2c2d32] backdrop-blur-md border border-[#35373c] rounded-xl shadow-2xl">
      
      <span className="text-sm text-gray-300 ml-1 hidden sm:block">
        {message}
      </span>
      
      <div className="flex gap-2 w-full sm:w-auto justify-end">
        <button
          onClick={onReset}
          className="px-4 py-1.5 text-sm bg-[#393a3f] hover:bg-[#4a4b52] rounded-lg font-medium text-white transition-colors"
        >
          Reset
        </button>
        <button
          onClick={onSave}
          className="px-4 py-1.5 text-sm bg-[#5765f2] hover:bg-[#4452bb] rounded-lg font-medium text-white transition-colors"
        >
          Save
        </button>
      </div>

    </div>
  );
};