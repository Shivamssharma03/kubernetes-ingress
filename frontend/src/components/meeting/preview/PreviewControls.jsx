
import MicButton from "./MicButton";
import VideoButton from "./VideoButton";


const PreviewControls = ({ micOn, setMicOn, camOn, setCamOn }) => {
  const toggleMic = () => {
    const newMicState = !micOn;
    setMicOn(newMicState);

    // Toggle LiveKit microphone if connected
    if (window.currentRoom) {
      window.currentRoom.localParticipant.setMicrophoneEnabled(newMicState);
    }

    // Stop audio analysis when mic is turned off
    if (!newMicState) {
      const videoElem = document.querySelector("video");
      if (videoElem && videoElem.srcObject) {
        const audioTracks = videoElem.srcObject.getAudioTracks();
        audioTracks.forEach(track => track.enabled = false);
      }
    }
  };

 const toggleCam = () => {
    const newCamState = !camOn;
    setCamOn(newCamState);

    // Toggle LiveKit camera if connected
    if (window.currentRoom) {
      window.currentRoom.localParticipant.setCameraEnabled(newCamState);
    }

    // For local preview: if turning OFF camera, stop rendering video
    const videoElem = document.querySelector("video");
    if (!newCamState && videoElem) {
      videoElem.pause();
      videoElem.srcObject = null;
    }
  };

  
  return (
    <div className="flex justify-between  px-4 w-full items-center gap-3 mt-3">
      <div className="flex gap-2 justify-center   items-center">
      <MicButton micOn={micOn} toggleMic={toggleMic}></MicButton>
      <VideoButton camOn={camOn} toggleCam={toggleCam}></VideoButton>
      <button className="border border-[#272A31] flex justify-center items-center p-1 rounded-lg">
        <img src="/controls/mode.png" alt=""  className="h-[32px] w-[32px]"/>
        

      </button>

      </div>
      <div className="flex items-center justify-between">
        <button className="border border-[#272A31] rounded-lg flex justify-center items-center p-1">
          <img src="/settingsicon.png" className=" h-[30px] w-[30px]" alt="" />

        </button>
      </div>
     
 
      {/* Other buttons remain the same */}
      {/* ... */}
    </div>
  );
};

export default PreviewControls;

 


    