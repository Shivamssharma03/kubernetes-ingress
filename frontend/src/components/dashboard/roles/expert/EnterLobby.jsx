"use client";
import Image from "next/image";
import { useState } from "react";

const EnterLobby = () => {

  return (
    <>
      <div className="p-10 flex h-[40%] justify-end">
        <div className="relative bg-white shadow-lg rounded-2xl w-full max-w-3xl overflow-hidden">
          {/* Top section */}
          <div className="flex justify-end mr-10 h-[60%] items-center space-x-4 p-6">
            {/* Video Icon */}
            <div className="absolute left-0 top-1/3 -translate-y-1/2 h-[60%]">
              <Image
                src="/video.png"
                alt="Video Icon"
                width={150}
                height={150}
                className="h-full w-auto object-contain"
              />
            </div>

            {/* Welcome Text */}
            <h2 className="text-3xl font-medium text-gray-900">
              Welcome John Doe
            </h2>

            {/* Profile Image */}
            <div className="flex-shrink-0">
              <Image
                src="/avatar.png"
                alt="Profile"
                width={50}
                height={50}
                className="rounded-full"
              />
            </div>
          </div>

          {/* KYC NOT STARTED */}
          
            <div className="  w-full  text-white flex justify-end items-center px-6 py-1 rounded-b-2xl">
              <button
                
                className="bg-[#007AFF] text-white text-sm p-4 py-3 rounded-md hover:bg-blue-500"
              >
                Enter Lobby
              </button>
            </div>
        </div>
      </div>
    </>
  );
};

export default EnterLobby;
