'use client'; // Only if using Next.js App Router

export default function GuestInfo() {
  return (
    <div className="max-w-2xl w-full h-full items-center flex flex-col md:flex-row bg-[#1b151b] text-white border border-gray-600 rounded-lg ">
      {/* Left: Icon or Image section */}
      <div className="w-full md:w-[45%] h-[40vh] md:h-full flex items-center justify-center">
        {/* Replace this with your image or icon */}
        <div className="w-64 h-56 rounded-lg">
          <img src="/video.png" className="w-full h-full " alt="Guest Icon" />
        </div>
      </div>

      {/* Right: Details */}
      <div className="w-full px-2  md:w-[65%] h-[30vh] md:h-[50%] flex flex-col justify-end  gap-4 text-sm">
        <div className="flex  gap-1 w-full items-center">
          <span className="font-semibold text-lg">Guest ID :</span>
          <span className="text-gray-300 ">Guest-39402</span>
        </div>

        <div className="flex  gap-1 items-center">
          <span className="font-semibold text-lg">Edit Display Name :</span>
          <span className="text-gray-300">Guest-39402</span>
        </div>

        <div className="flex gap-1 items-center">
          <span className="font-semibold text-lg">Role :</span>
          <span className="text-gray-300">View-Only / Limited Interaction</span>
        </div>
        <div className=" flex justify-end items-center mt-6 px-3 w-full">
        <button className="mt-6 border border-white w-fit bg-gray-700 text-white px-4 py-2 rounded hover:bg-gray-500 transition text-sm">
          Join
        </button>

        </div>

      </div>
    </div>
  );
}
