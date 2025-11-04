import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/router";
import ScreenShareModal from "./ScreenShare";
import EmojiReactions from "./EmojiReactions";

export default function CenterControls({
  onStartShare,
  onStopShare,
  isScreenSharing,
  room,
  toggleHandRaise,
  isHost,
}) {
  const [showShareModal, setShowShareModal] = useState(false);
  const [showLeaveOptions, setShowLeaveOptions] = useState(false);
  const [showEndSessionModal, setShowEndSessionModal] = useState(false);

  const router = useRouter();

  const handleLeave = () => {
    if (room) room.disconnect();
    router.push("/certificate");
  };

  const handleEndSession = () => {
    // You can also broadcast a "session-ended" event here
    if (room) room.disconnect(); // All users must be disconnected via server logic ideally
    router.push("/session-ended");
  };

  const handleSelectShareOption = async (type) => {
    setShowShareModal(false);
    if (onStartShare) onStartShare(type);
  };

  return (
    <>
      <div className="flex cursor-pointer gap-3">
        {/* Screen Share */}
        <div className="flex border rounded">
          {!isScreenSharing ? (
            <button
              className="p-1 border-r"
              onClick={() => setShowShareModal(true)}
            >
              <Image
                src="/controls/screenshare.png"
                alt="Share"
                width={30}
                height={30}
              />
            </button>
          ) : (
            <button className="p-1 border-r bg-red-600" onClick={onStopShare}>
              <Image
                src="/controls/stopshare.png"
                alt="Stop Share"
                width={30}
                height={30}
              />
            </button>
          )}
          <button className="rounded">
            <Image src="/controls/more.png" alt="More" width={25} height={25} />
          </button>
        </div>

        {/* Hand raise */}
        <button
          className="p-[6px] border-black border rounded-lg"
          onClick={toggleHandRaise}
        >
          <Image
            src="/controls/handraise.png"
            alt="Hand"
            width={30}
            height={30}
          />
        </button>

        {/* Emoji */}
        <div className="flex gap-3 items-center">
          <EmojiReactions room={room} />
        </div>

        {/* Leave */}
        <div className="relative">
          <div className="flex bg-[#C74E5B] rounded  h-full gap-1 items-center">
            <button
              className="flex border-r p-2"
              onClick={() => {
                if (isHost) {
                  setShowLeaveOptions(true);
                } else {
                  handleLeave();
                }
              }}
            >
              <Image
                src="/controls/exit.png"
                alt="logout"
                width={30}
                height={30}
              />
            </button>
            <button>
              <Image
                src="/controls/more.png"
                alt="More"
                width={25}
                height={25}
              />
            </button>
          </div>

          {/* Leave options for host */}
          {showLeaveOptions && (
            <div className="absolute top-12 right-0 bg-white text-black p-3 rounded shadow-lg z-50 space-y-2 w-48">
              <button
                className="w-full bg-gray-100 hover:bg-gray-200 py-1 rounded"
                onClick={() => {
                  setShowLeaveOptions(false);
                  handleLeave();
                }}
              >
                Leave Session
              </button>
              <button
                className="w-full bg-red-500 hover:bg-red-600 text-white py-1 rounded"
                onClick={() => {
                  setShowLeaveOptions(false);
                  setShowEndSessionModal(true);
                }}
              >
                End Session
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Screen share modal */}
      {showShareModal && (
        <ScreenShareModal
          onClose={() => setShowShareModal(false)}
          onSelect={handleSelectShareOption}
        />
      )}

      {/* End Session Confirmation Modal */}
      {showEndSessionModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white rounded-lg p-6 w-96 text-center">
            <h2 className="text-lg font-bold mb-4">End Session for All?</h2>
            <p className="mb-6">This will disconnect all participants.</p>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => setShowEndSessionModal(false)}
                className="bg-gray-300 px-4 py-2 rounded"
              >
                Cancel
              </button>
              <button
                onClick={handleEndSession}
                className="bg-red-600 text-white px-4 py-2 rounded"
              >
                End Session
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
