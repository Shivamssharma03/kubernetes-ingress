import Image from "next/image";

export default function LeftControls({ micEnabled, toggleMic, camEnabled, toggleCam }) {
  return (
    <div className="flex gap-3">
      {/* Mic Button */}
      <div className={`flex ${micEnabled ? "bg-transparent border" : "bg-[#2E3038]"} rounded-lg`}>
        <button 
          onClick={toggleMic} 
          className="p-2 border-r transition"
          aria-label={micEnabled ? "Mute microphone" : "Unmute microphone"}
        >
          <Image
            src={`/controls/${micEnabled ? "micon.png" : "micoff.png"}`}
            alt={micEnabled ? "Mic on" : "Mic off"}
            width={30}
            height={30}
            priority
          />
        </button>
        <button className="p-1" aria-label="Microphone settings">
          <Image src="/controls/more.png" alt="More options" width={30} height={30} priority />
        </button>
      </div>

      {/* Camera Button */}
      <div className={`flex ${camEnabled ? "bg-transparent border" : "bg-[#2E3038]"} rounded-lg`}>
        <button 
          onClick={toggleCam} 
          className="p-2 border-r transition"
          aria-label={camEnabled ? "Turn camera off" : "Turn camera on"}
        >
          <Image
            src={`/controls/${camEnabled ? "video.png" : "videooff.png"}`}
            alt={camEnabled ? "Camera on" : "Camera off"}
            width={30}
            height={30}
            priority
          />
        </button>
        <button className="p-1" aria-label="Camera settings">
          <Image src="/controls/more.png" alt="More options" width={30} height={30} priority />
        </button>
      </div>

      {/* Mode Button */}
      <button className="p-1 rounded-lg border" aria-label="Change view mode">
        <Image src="/controls/mode.png" alt="View mode" width={32} height={32} priority />
      </button>
    </div>
  );
}