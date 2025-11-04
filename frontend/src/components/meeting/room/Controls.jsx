import LeftControls from "./LeftControls";
import CenterControls from "./CenterControls";
import RightControls from "./RightControls";

export default function Controls({
  micEnabled,
  camEnabled,
  toggleMic,
  toggleCam,
  participants,
  pendingRequests,
  isHost,
  admitParticipant,
  denyParticipant,
  onToggleParticipantsPanel,
  onToggleChatPanel,
  startScreenShare,
  stopScreenShare,
  isScreenSharing,
  toggleHandRaise, // <-- pass here
  room,
  onStartShare,
  onStopShare,
}) {
  return (
    <div className="flex justify-between items-center   px-12 py-5 relative w-full">
      <LeftControls
        micEnabled={micEnabled}
        toggleMic={toggleMic}
        camEnabled={camEnabled}
        toggleCam={toggleCam}
      />
      <CenterControls
        room={room}
        onStartShare={onStartShare}
        onStopShare={onStopShare}
        isScreenSharing={isScreenSharing}
        toggleHandRaise={toggleHandRaise}
        isHost={isHost}
      />

      <RightControls
        participants={participants}
        pendingRequests={pendingRequests}
        isHost={isHost}
        onAdmit={admitParticipant}
        onDeny={denyParticipant}
        onToggleParticipantsPanel={onToggleParticipantsPanel}
        onToggleChatPanel={onToggleChatPanel}
      />
    </div>
  );
}
