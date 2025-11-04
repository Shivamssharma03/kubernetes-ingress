import React, { useState } from 'react'
import Image from "next/image";
import Ai from './Ai';

export default function RoomHeader() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState("Green Earth Conference");

  const rooms = [
    "Halls",
    "All in Action",
    "ML Roundtable 2025",
    "Data-Driven Decisions",
    "Prediction Power",
    "Autonomy Lab",
    "The Future of Web"
  ];

  return (
    <>
      {/* Blur overlay when dropdown is open */}
      {isDropdownOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-10"
          onClick={() => setIsDropdownOpen(false)}
        />
      )}

      <div className="flex justify-between items-center p-2 px-4 text-white relative z-20">
        <div className="relative">
          <button 
            className="font-semibold text-lg ml-8 flex items-center gap-2"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            {selectedRoom}
            <Image 
              src="/arrowdown.png" 
              className={`transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} 
              alt="arrow" 
              width={12} 
              height={6} 
            />
          </button>
          
          {/* Dropdown menu */}
          {isDropdownOpen && (
            <div className="absolute left-0 mt-2 w-64 bg-gray-800 rounded-lg shadow-lg z-30">
              {rooms.map((room) => (
                <div
                  key={room}
                  className={`px-4 py-2 hover:bg-gray-700 cursor-pointer ${
                    selectedRoom === room ? 'bg-gray-700' : ''
                  }`}
                  onClick={() => {
                    setSelectedRoom(room);
                    setIsDropdownOpen(false);
                  }}
                >
                  {room}
                </div>
              ))}
            </div>
          )}
        </div>
        <Ai />
      </div>
    </>
  );
}