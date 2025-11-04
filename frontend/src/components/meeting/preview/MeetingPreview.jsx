"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation"; // ← Change this import
import MeetingHeader from "@/components/meeting/preview/PreviewHeader";
import PermissionModal from "@/components/meeting/preview/PermissionModal";
import PreviewControls from "@/components/meeting/preview/PreviewControls";
import AudioVideo from "./AudioVideo";
import ParticipantName from "@/components/meeting/preview/ParticipantName";
import { nanoid } from "nanoid";
import { useMeetingStore } from "@/store/meetingStore";

const MeetingPreview = () => {
  const router = useRouter(); // ← This will now work correctly
  const videoRef = useRef(null);

  const {
    name,
    micOn,
    camOn,
    setName,
    toggleMic,
    toggleCam,
    setMeeting,
  } = useMeetingStore();

  const [hasPermission, setHasPermission] = useState(false);
  const [stream, setStream] = useState(null);
  const [showPermissionModal, setShowPermissionModal] = useState(false);

  useEffect(() => {
    async function requestPermissions() {
      try {
        const s = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });
        setStream(s);
        setHasPermission(true);
      } catch (err) {
        setShowPermissionModal(true);
      }
    }
    requestPermissions();
  }, []);

  const handleStartMeeting = () => {
    if (!hasPermission) {
      alert("Enable camera and microphone first");
      return;
    }

    // Since we're in App Router, we don't have router.query
    // You'll need to get the room ID from somewhere else
    const roomId = nanoid(8); // Always generate new ID for now

    // store meeting info globally
    setMeeting({
      code: roomId,
      startedAt: new Date().toISOString(),
    });

    // redirect to the meeting room
    router.push(`/meeting/${roomId}`);
  };

  return (
    <div className="h-screen bg-transparent flex border border-black flex-col items-center justify-center text-white">
      {showPermissionModal && (
        <PermissionModal
          onRetry={() => {
            setShowPermissionModal(false);
            window.location.reload();
          }}
          onDismiss={() => setShowPermissionModal(false)}
        />
      )}

      <div className="flex justify-center items-center flex-col gap-1">
        <MeetingHeader />

        {/* ✅ Live video preview */}
        <AudioVideo
          videoRef={videoRef}
          camOn={camOn}
          stream={stream}
          micOn={micOn}
        />

        {/* ✅ Mic / Cam toggle buttons */}
        <PreviewControls
          micOn={micOn}
          toggleMic={toggleMic}
          camOn={camOn}
          toggleCam={toggleCam}
        />

        {/* ✅ Participant name input + start button */}
        <ParticipantName name={name} setName={setName} onStart={handleStartMeeting} />
      </div>
    </div>
  );
};

export default MeetingPreview;