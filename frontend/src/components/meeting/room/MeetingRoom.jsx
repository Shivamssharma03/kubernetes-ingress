"use client";
import { useEffect, useState, useRef } from "react";
import { Room as LiveRoom, RoomEvent } from "livekit-client";
import LoadingOverlay from "@/components/meeting/preview/LoadingOverlay";
import VideoGrid from "@/components/meeting/room/VideoGrid";
import Controls from "@/components/meeting/room/Controls";
import RoomHeader from "@/components/meeting/room/RoomHeader";
import ParticipantsPanel from "@/components/meeting/room/ParticipantsPanel";
import ChatPanel from "@/components/meeting/room/ChatPanel";
import { useMeetingStore } from "@/store/meetingStore";
import { useParams, useRouter } from "next/navigation";
import { use } from "react";
import { useAuth } from "@/context/AuthContext";

export default function MeetingRoom() {
  const router = useRouter();
  const params = useParams();
  const roomCode = params.code;
  // ✅ Zustand store
  const {
    name,
    setName,
    micOn,
    camOn,
    setMeeting,
    participants,
    setParticipants,
    screenSharing,
    setScreenSharing,
    raisedHands,
    toggleHandRaise,
  } = useMeetingStore();
  const { user } = useAuth();

  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [localStream, setLocalStream] = useState(null);
  const [isHost, setIsHost] = useState(false);
  const [pendingRequests, setPendingRequests] = useState([]);
  const [activePanel, setActivePanel] = useState(null); // 'participants' | 'chat'

  const [screenStream, setScreenStream] = useState(null);
  useEffect(() => {
    if (user?.username && !name) {
      setName(user.username);
    }
  }, [user, name, setName]);
  // 🔑 Join room when roomCode + name available
  useEffect(() => {
    if (!roomCode || !name) return;

    let lkRoom;

    const joinRoom = async () => {
      try {
        // 1️⃣ Get token from backend
        const { data } = await api.post("/api/meeting/token", {
          room: roomCode,
          name,
        });
        const { token, isHost } = await data;
        setIsHost(isHost);

        // 2️⃣ Connect to LiveKit
        lkRoom = new LiveRoom();
        await lkRoom.connect(process.env.NEXT_PUBLIC_LIVEKIT_URL, token);

        // 3️⃣ Get user media (mic/cam)
        const userStream = await navigator.mediaDevices.getUserMedia({
          video: {
            width: { ideal: 1280 },
            height: { ideal: 720 },
            frameRate: { ideal: 30 },
            aspectRatio: 1.7778,
          },
          audio: true,
        });
        setLocalStream(userStream);

        // 4️⃣ Publish local tracks
        const [audioTrack] = userStream.getAudioTracks();
        const [videoTrack] = userStream.getVideoTracks();

        if (audioTrack && micOn)
          await lkRoom.localParticipant.publishTrack(audioTrack);
        if (videoTrack && camOn)
          await lkRoom.localParticipant.publishTrack(videoTrack);

        // 5️⃣ Sync participants
        const updateParticipants = () => {
          setParticipants(Array.from(lkRoom.participants.values()));
        };

        lkRoom.on(RoomEvent.ParticipantConnected, updateParticipants);
        lkRoom.on(RoomEvent.ParticipantDisconnected, updateParticipants);
        lkRoom.on(RoomEvent.TrackSubscribed, updateParticipants);
        lkRoom.on(RoomEvent.TrackUnsubscribed, updateParticipants);

        // Custom event for pending requests
        lkRoom.on("pendingParticipant", (request) =>
          setPendingRequests((prev) => [...prev, request])
        );

        updateParticipants();
        setRoom(lkRoom);
        setMeeting({ code: roomCode, startedAt: new Date().toISOString() }); // ✅ store meeting globally
        setLoading(false);
      } catch (err) {
        console.error("Room join error:", err);
      }
    };

    joinRoom();

    return () => {
      if (lkRoom) lkRoom.disconnect();
      if (localStream) localStream.getTracks().forEach((t) => t.stop());
    };
  }, [roomCode, name, micOn, camOn]);

  // 🔧 Handle remote events
  useEffect(() => {
    if (!room) return;

    const handleDisconnected = () => {
      console.warn("Disconnected from LiveKit, attempting reconnect...");
    };

    const handleData = (data) => {
      try {
        const msg = JSON.parse(data.payload);
        if (msg.type === "hand") {
          toggleHandRaise(msg.id); // sync raised hands via store
        }
      } catch (err) {
        console.error("Invalid data payload:", err);
      }
    };

    room.on(RoomEvent.Disconnected, handleDisconnected);
    room.on("data", handleData);

    return () => {
      room.off(RoomEvent.Disconnected, handleDisconnected);
      room.off("data", handleData);
    };
  }, [room]);

  // 🔧 Screen sharing
  const startScreenShare = async () => {
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
      });
      setScreenStream(stream);
      setScreenSharing(true);

      const track = stream.getVideoTracks()[0];
      if (room?.state === "connected") {
        await room.localParticipant.publishTrack(track);
      }

      track.onended = () => stopScreenShare();
    } catch (err) {
      console.error("Error sharing screen:", err);
    }
  };

  const stopScreenShare = () => {
    if (screenStream) screenStream.getTracks().forEach((t) => t.stop());
    setScreenStream(null);
    setScreenSharing(false);
    if (room) {
      room.localParticipant.tracks.forEach((pub) => {
        if (pub.track?.source === "screen_share") {
          room.localParticipant.unpublishTrack(pub.track);
        }
      });
    }
  };

  if (loading) return <LoadingOverlay />;

  return (
    <div className="h-screen border border-red-500 flex flex-col bg-transparent">
      <RoomHeader
        roomCode={roomCode}
        onCopyLink={() => navigator.clipboard.writeText(window.location.href)}
      />

      <div className="flex flex-1">
        <div
          className="transition-[flex-basis] duration-1000 ease-in-out overflow-hidden flex"
          style={{ flexBasis: activePanel ? "75%" : "100%" }}
        >
          <VideoGrid
            localStream={localStream}
            camEnabled={camOn}
            micEnabled={micOn}
            participants={participants}
            raisedHands={raisedHands}
            localName={name}
          />
        </div>

        {activePanel && (
          <div className="w-1/4 bg-[#11131A] rounded-xl mx-4">
            {activePanel === "participants" && (
              <ParticipantsPanel
                participants={participants}
                pendingRequests={pendingRequests}
                isHost={isHost}
                onClose={() => setActivePanel(null)}
                localName={name}
                raisedHands={raisedHands}
              />
            )}
            {activePanel === "chat" && (
              <ChatPanel onClose={() => setActivePanel(null)} />
            )}
          </div>
        )}

        {screenSharing && screenStream && (
          <div className="absolute top-2 right-2 w-48 border-2 border-green-500 rounded">
            <video
              autoPlay
              muted
              playsInline
              ref={(video) => video && (video.srcObject = screenStream)}
            />
            <p className="text-xs text-center bg-green-500 text-white">
              You're presenting
            </p>
          </div>
        )}
      </div>

      <Controls
        micEnabled={micOn}
        camEnabled={camOn}
        toggleMic={() => useMeetingStore.setState((s) => ({ micOn: !s.micOn }))}
        toggleCam={() => useMeetingStore.setState((s) => ({ camOn: !s.camOn }))}
        participants={participants}
        pendingRequests={pendingRequests}
        isHost={isHost}
        onToggleParticipantsPanel={() =>
          setActivePanel(activePanel === "participants" ? null : "participants")
        }
        onToggleChatPanel={() =>
          setActivePanel(activePanel === "chat" ? null : "chat")
        }
        onStartShare={startScreenShare}
        onStopShare={stopScreenShare}
        isScreenSharing={screenSharing}
        toggleHandRaise={() => toggleHandRaise("local")}
      />
    </div>
  );
}
