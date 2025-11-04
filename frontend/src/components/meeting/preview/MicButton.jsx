import React, { useEffect, useState } from "react";
import { FiMic, FiMicOff, FiMoreVertical } from "react-icons/fi";
import Image from "next/image";

const MicButton = ({ micOn, toggleMic }) => {
  const [devices, setDevices] = useState([]);
  const [selectedDeviceId, setSelectedDeviceId] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    const getDevices = async () => {
      try {
        await navigator.mediaDevices.getUserMedia({ audio: true });
        const allDevices = await navigator.mediaDevices.enumerateDevices();
        const audioInputs = allDevices.filter(
          (device) => device.kind === "audioinput"
        );
        setDevices(audioInputs);
        if (!selectedDeviceId && audioInputs.length > 0) {
          setSelectedDeviceId(audioInputs[0].deviceId);
        }
      } catch (err) {
        console.error("Mic permission denied or error:", err);
      }
    };

    getDevices();
    navigator.mediaDevices.addEventListener("devicechange", getDevices);
    return () =>
      navigator.mediaDevices.removeEventListener("devicechange", getDevices);
  }, [selectedDeviceId]);

  const handleDeviceSelect = (id) => {
    setSelectedDeviceId(id);
    setShowDropdown(false);
  };

  return (
    <div className="relative flex items-center justify-center gap-1 w-[40%]  bg-[#2E3038] rounded-xl">
      <div className="  ">
        <button
          className={`py-3 px-2   border-r border-black   text-white flex flex-col items-center `}
          onClick={toggleMic}
        >
          {micOn ? (
            <Image
              src="/controls/micon.png"
              // className="h-[25px] w-[25px]"
              alt="Mic On"
              width={28}
              height={28}
            />
          ) : (
            <Image
              src="/controls/micoff.png"
              // className="h-[25px] w-[25px]"
              alt="Mic Off"
              width={28}
              height={28}
            />
          )}
        </button>
      </div>
      <div className="flex items-center justify-center ">
        <button
          className="px-1  text-white "
          onClick={() => setShowDropdown(!showDropdown)}
        >
          <img src="/controls/more.png" alt="" className="h-[22x] w-[22px] " />
        </button>
      </div>

      {showDropdown && (
        <div className="absolute top-12 right-0 bg-[#2E3038] rounded-md shadow-md w-64 z-50">
          {devices.length > 0 ? (
            <ul className="p-2">
              {devices.map((device) => (
                <li
                  key={device.deviceId}
                  onClick={() => handleDeviceSelect(device.deviceId)}
                  className={`cursor-pointer px-3 py-2 text-sm hover:bg-gray-700 rounded ${
                    selectedDeviceId === device.deviceId ? " font-semibold" : ""
                  }`}
                >
                  {device.label || "Unnamed Microphone"}
                </li>
              ))}
            </ul>
          ) : (
            <div className="p-3 text-sm text-gray-500">
              No microphones detected
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default MicButton;
