// components/meeting/room/ParticipantsPanel.jsx
import React from "react";
import Image from "next/image";
import { RxCross2 } from "react-icons/rx";
import { IoSearch } from "react-icons/io5";

export default function ParticipantsPanel({
  participants = [],
  pendingRequests = [],
  isHost = false,
  onAdmit,
  onDeny,
  onClose,
  raisedHands = {}, // Add this prop
  localName = "You",
}) {
  return (
    <div
      className="h-full flex flex-col w-full bg-[#11131A] rounded-xl"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="p-4 border-b  border-gray-700 flex justify-between items-center">
        <h2 className="text-lg font-semibold bg-[#272A31] py-2 px-3 rounded-lg  text-white">People</h2>
           <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-700">
                  <RxCross2 color='white' size={20} />
            </button>
      </div>

      <div className="p-2 border-b border-gray-700">
        <div className="flex items-center px-2 py-3 bg-[#191B23] rounded-xl mx-2">
         <IoSearch color="white" size={20}/>
          <input
            type="text"
            placeholder="Search for people"
            className="ml-2 text-white bg-transparent placeholder-white border-none outline-none text-sm w-full"
          />
        </div>
      </div>

      <div className="p-2 text-white">
        <h3 className="text-sm font-medium px-2 py-1">IN THE MEETING</h3>
        <div className="flex w-[90%] mx-2 justify-between">
        <p className="text-xs px-2 py-1">Contributors</p>
        <p className="text-xs px-2 py-1">1</p>

        </div>
      </div>

      <div className="space-y-2 p-2">
        {/* Local participant (you) */}
        <div className="flex items-center p-2 rounded hover:bg-gray-800">
          <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center mr-3">
            {localName.substring(0, 2).toUpperCase()}
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-white">{localName} (You)</p>
            <p className="text-xs text-gray-400">Meeting host</p>
          </div>
          <div className="text-xs text-gray-400">Host</div>
        </div>

        {/* Remote participants */}
        {participants.map((p) => (
          <div
            key={p.identity}
            className="flex items-center p-2 rounded hover:bg-gray-800"
          >
            <div className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center mr-3">
              {p.identity.substring(0, 2).toUpperCase()}
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">{p.identity}</p>
            </div>
            <div className="text-xs text-gray-400">Guest</div>
          </div>
        ))}
      </div>

      {/* Pending requests section (only for host) */}
      {isHost && pendingRequests.length > 0 && (
        <div className="mt-4 p-2 border-t border-gray-700">
          <h3 className="text-sm font-medium px-2 py-1">PENDING REQUESTS</h3>
          <div className="space-y-2">
            {pendingRequests.map((p) => (
              <div
                key={p.sid}
                className="flex items-center justify-between p-2 rounded hover:bg-gray-800"
              >
                <div className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center mr-3">
                    {p.identity.substring(0, 2).toUpperCase()}
                  </div>
                  <p className="text-sm font-medium">{p.identity}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => onAdmit(p)}
                    className="text-xs bg-green-600 hover:bg-green-700 px-2 py-1 rounded"
                  >
                    Admit
                  </button>
                  <button
                    onClick={() => onDeny(p)}
                    className="text-xs bg-red-600 hover:bg-red-700 px-2 py-1 rounded"
                  >
                    Deny
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {Object.values(raisedHands).some(Boolean) && (
        <div className="p-2">
          <h3 className="text-sm font-medium px-2 py-1">Raised hands</h3>
          {Object.entries(raisedHands)
            .filter(([id, raised]) => raised)
            .map(([id]) => {
              const isLocal = id === "local";
              return (
                <div
                  key={id}
                  className="flex items-center justify-between p-2 rounded hover:bg-gray-800"
                >
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center mr-3">
                      {isLocal
                        ? localName.substring(0, 2).toUpperCase()
                        : id.substring(0, 2).toUpperCase()}
                    </div>
                    <p className="text-sm font-medium">
                      {isLocal ? `${localName} (You)` : id}
                    </p>
                  </div>
                  <span className="text-xs text-yellow-400">✋</span>
                </div>
              );
            })}
        </div>
      )}

        {Object.values(raisedHands).some(Boolean) && (
        <div className="mt-4 p-2 border-t border-gray-700">
          <h3 className="text-sm font-medium px-2 py-1 text-white">Raised hands</h3>
          <div className="space-y-2">
            {Object.entries(raisedHands)
              .filter(([_, raised]) => raised)
              .map(([id]) => {
                const isLocal = id === "local";
                const participant = isLocal 
                  ? { identity: localName }
                  : participants.find(p => p.identity === id);
                
                if (!participant) return null;

                return (
                  <div
                    key={id}
                    className="flex items-center justify-between p-2 rounded hover:bg-gray-800"
                  >
                    <div className="flex items-center">
                      <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center mr-3">
                        {participant.identity.substring(0, 2).toUpperCase()}
                      </div>
                      <p className="text-sm font-medium text-white">
                        {participant.identity}{isLocal && " (You)"}
                      </p>
                    </div>
                    <span className="text-xs text-yellow-400">✋</span>
                  </div>
                );
              })}
          </div>
        </div>
      )}
    </div>
  );
}
