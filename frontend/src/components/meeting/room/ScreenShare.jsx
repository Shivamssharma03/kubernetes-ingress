// components/meeting/room/ScreenShareModal.jsx
import React from "react";

export default function ScreenShareModal({ onClose, onSelect }) {
  const options = [
    { label: "Share Tab", type: "tab" },
    { label: "Share Window", type: "window" },
    { label: "Entire Screen", type: "screen" },
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-[#1a1a1a] p-6 rounded-lg shadow-lg w-80">
        <h2 className="text-white text-lg font-semibold mb-4">
          What do you want to share?
        </h2>
        <div className="flex flex-col gap-3">
          {options.map((opt) => (
            <button
              key={opt.type}
              onClick={() => onSelect(opt.type)}
              className="bg-gray-700 hover:bg-gray-600 text-white py-2 px-4 rounded text-sm"
            >
              {opt.label}
            </button>
          ))}
        </div>
        <button
          onClick={onClose}
          className="mt-4 text-gray-400 hover:text-white text-sm"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
