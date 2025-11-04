// components/meeting/room/RightControls.jsx
import React, { useState } from 'react';
import Image from "next/image";

export default function RightControls({
  participants = [],
  pendingRequests = [],
  isHost = false,
  onAdmit,
  onDeny,
  localName = "You",
  onToggleParticipantsPanel,
  onToggleChatPanel
}) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState("Breakout Rooms");
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isParticipantOpen,setIsParticipantOpen] = useState(false)
  
   const handleChatBgAndToggle = () => {
    setIsChatOpen((prev) => {
      const newState = !prev;
      if (newState) setIsParticipantOpen(false); // Close participants if opening chat
      return newState;
    });
    onToggleChatPanel?.();
  };

  const handlePeopleBgAndToggle = () => {
    setIsParticipantOpen((prev) => {
      const newState = !prev;
      if (newState) setIsChatOpen(false); // Close chat if opening participants
      return newState;
    });
    onToggleParticipantsPanel?.();
  };

  const toggleDropdown = () => setDropdownOpen((prev) => !prev);

  return (
    <div className="flex gap-3 relative">
      {/* Chat Button */}
       <button
      className={`p-1 cursor-pointer  rounded transition-colors duration-300 ${
        isChatOpen ? "bg-[#2E3038]" : 'bg-transparent border border-black' 
      }`}
      onClick={handleChatBgAndToggle}
    >
      <Image src="/controls/message.png" alt="Chat" width={30} height={30} />
    </button>

      {/* Participants Button */}
      <div className={`flex px-2 cursor-pointer items-center justify-center border rounded relative
      ${isParticipantOpen ? "bg-[#2E3038]" : 'bg-transparent border border-black'}`} 
        onClick={handlePeopleBgAndToggle}
      >
        <button 
          
        >
          <Image src="/controls/participants.png" alt="Participants" width={30} height={30} />
        </button>
        <span className="text-xs text-white ml-1">{participants.length + 1}</span>
      </div>

      {/* More Options Dropdown */}
      <button
        className="p-1 border-black cursor-pointer border rounded"
        onClick={toggleDropdown}
      >
        <Image src="/controls/ham.png" alt="More" width={30} height={30} />
      </button>

      {dropdownOpen && (
        <div className="absolute bottom-16 right-0 bg-[#1a1a1a] text-white rounded-md shadow-lg w-56 p-2 space-y-1 border border-gray-700">
          {["Breakout Rooms", "Chat", "Q&A", "AI", "Polls"].map((item) => (
            <div
              key={item}
              onClick={() => {
                setSelectedItem(item);
                if (item === "Chat") onToggleChatPanel();
                setDropdownOpen(false);
              }}
              className={`flex justify-between items-center p-2 rounded hover:bg-gray-700 cursor-pointer ${
                selectedItem === item ? "bg-gray-700" : ""
              }`}
            >
              <span>{item}</span>
              {selectedItem === item && (
                <span>
                  <Image src="/controls/tick.png" alt="Check" width={20} height={20} />
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}