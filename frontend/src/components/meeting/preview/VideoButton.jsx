import React from "react";
import { CiVideoOff } from "react-icons/ci";
import { CiVideoOn } from "react-icons/ci";
import Image from "next/image";
const VideoButton = ({ camOn, toggleCam }) => {
  return (
    <div className="flex items-center justify-center  rounded-xl bg-[#2E3038]  ">
      <div className="flex   items-center justify-center  ">
        <button
          className="  py-2 px-2 border-r border-black   text-white h-full"
          onClick={toggleCam}
        >
          {camOn ? (
            <Image
              src="/controls/video.png"
              // className="h-[34px] w-[34px] "
              alt="Video On"
              width={36}
              height={36}
            />
          ) : (
            <Image
              src="/controls/videooff.png"
              // className="h-[25px] w-[33px] "
              width={36}
              height={36}
              alt="Video Off"
            />
          )}
        </button>
      </div>
      <div>
        <button className=" p-3 rounded-xl  text-white">
          <Image src="/controls/more.png" alt="more" width={22} height={22} />
        </button>
      </div>
    </div>
  );
};

export default VideoButton;
