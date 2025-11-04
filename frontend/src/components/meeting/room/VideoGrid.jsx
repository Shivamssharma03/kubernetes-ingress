import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function VideoGrid({
  localStream,
  camEnabled,
  micEnabled,
  participants = [], // Add default empty array
  raisedHands = {}   // Add default empty object
}) {
  const videoRef = useRef(null);
  const [audioLevel, setAudioLevel] = useState(0);

  /** Audio Visualization for local user */
  useEffect(() => {
    if (!localStream || !micEnabled) {
      setAudioLevel(0);
      return;
    }

    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const analyser = audioContext.createAnalyser();
    analyser.fftSize = 32;
    const source = audioContext.createMediaStreamSource(localStream);
    source.connect(analyser);

    const dataArray = new Uint8Array(analyser.frequencyBinCount);
    let raf;

    const animate = () => {
      analyser.getByteFrequencyData(dataArray);
      const avg = dataArray.reduce((a, b) => a + b, 0) / dataArray.length;
      setAudioLevel(avg);
      raf = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(raf);
      analyser.disconnect();
      audioContext.close();
    };
  }, [localStream, micEnabled]);

  /** Attach local video stream */
  useEffect(() => {
    if (videoRef.current && localStream && camEnabled) {
      videoRef.current.srcObject = localStream;
    } else if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, [localStream, camEnabled]);

  const getBarHeight = (i) => {
    const maxHeights = [13, 16, 13];
    const sensitivity = [1.5, 1.6, 1.5];
    const base = 2;
    const height = base + (audioLevel / 255) * maxHeights[i] * sensitivity[i];
    return Math.min(maxHeights[i], height);
  };

  const totalCount = 1 + participants.length;
  const visibleCount = Math.min(totalCount, 6);
  const extraCount = totalCount > 6 ? totalCount - 6 : 0;

  const getGridClass = (count) => {
    if (count === 1) return "grid-cols-1";
    if (count === 2) return "grid-cols-2";
    if (count <= 4) return "grid-cols-2";
    if (count <= 6) return "grid-cols-3";
    return "grid-cols-3";
  };

  return (
    <div
      className={`flex-1 mx-10 my-2 relative grid gap-4 ${getGridClass(
        visibleCount
      )}`}
    >
      {/* Local User Tile */}
      <div className="absolute inset-0 rounded-xl overflow-hidden flex items-center justify-center bg-black">
        {camEnabled ? (
          <video
            ref={videoRef}
            autoPlay
            muted
            playsInline
            className="w-full h-full object-contain transform scale-x-[-1]"
          />
        ) : (
          <div className="flex justify-center items-center">
            <span className="text-white text-2xl font-bold bg-purple-600 w-14 h-14 rounded-full flex justify-center items-center">
              KA
            </span>
          </div>
        )}

        {/* Mic Indicator */}
        <div className="absolute top-3 right-3 bg-[#293042] rounded-full flex items-center justify-center h-8 w-8 gap-[3px]">
          {!micEnabled ? (
            <Image
              src="/controls/micoff.png"
              alt="Mic Off"
              width={20}
              height={20}
            />
          ) : (
            [0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-[3px] rounded-sm bg-blue-200 transition-all duration-75"
                style={{ height: `${getBarHeight(i)}px` }}
              />
            ))
          )}
        </div>

        <span className="absolute bottom-2 left-2 bg-opacity-50 text-white px-2 py-1 rounded text-sm">
          You
        </span>
        {raisedHands["local"] && (
          <div className="absolute top-2 left-2 bg-gray-700 rounded-full p-1">
            ✋
          </div>
        )}
      </div>

      {/* Remote Participants Tiles */}
      {participants.slice(0, 5).map((p) => (
        <div
          key={p.identity}
          className="relative rounded-xl overflow-hidden flex items-center justify-center bg-black"
        >
          {/* TODO: Render remote participant video track when subscribed */}
          <span className="absolute bottom-2 left-2 bg-opacity-50 text-white px-2 py-1 rounded text-sm">
            {p.identity}
          </span>
          {raisedHands[p.identity] && (
            <div className="absolute top-2 left-2 bg-gray-700 rounded-full p-1">
              ✋
            </div>
          )}
        </div>
      ))}

      {/* Extra count */}
      {extraCount > 0 && (
        <div className="absolute bottom-2 right-2 bg-black bg-opacity-50 text-white px-2 py-1 rounded">
          +{extraCount} others
        </div>
      )}
    </div>
  );
}