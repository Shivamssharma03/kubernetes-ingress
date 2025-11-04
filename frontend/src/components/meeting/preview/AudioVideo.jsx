import { useEffect, useState } from "react";

export default function AudioVideo({ videoRef, camOn, stream, micOn }) {
  const [audioLevel, setAudioLevel] = useState(0);
  let audioContext = null;
  let analyser = null;
  let animationFrame = null;

  // Cleanup audio analysis
  const cleanupAudioAnalysis = () => {
    if (animationFrame) cancelAnimationFrame(animationFrame);
    if (analyser) analyser.disconnect();
    if (audioContext && audioContext.state !== "closed") {
      audioContext.close().catch((e) => console.error("Error closing audio context:", e));
    }
    setAudioLevel(0);
  };

  // Initialize audio analysis
  const initAudioAnalysis = () => {
    cleanupAudioAnalysis();

    if (!stream || !micOn) {
      setAudioLevel(0);
      return;
    }

    try {
      const audioTracks = stream.getAudioTracks();
      if (!audioTracks.length) return;

      // Create audio context
      audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const source = audioContext.createMediaStreamSource(new MediaStream(audioTracks));

      analyser = audioContext.createAnalyser();
      analyser.fftSize = 32;
      source.connect(analyser);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);

      const checkVolume = () => {
        analyser.getByteFrequencyData(dataArray);
        const avg = dataArray.reduce((a, b) => a + b, 0) / dataArray.length;
        setAudioLevel(avg);
        animationFrame = requestAnimationFrame(checkVolume);
      };

      checkVolume();
    } catch (err) {
      console.error("Audio analysis error:", err);
    }
  };

  // Handle video playback (videoRef)
  useEffect(() => {
    if (videoRef?.current) {
      const videoTracks = camOn && stream ? stream.getVideoTracks() : [];
      videoRef.current.srcObject = new MediaStream(videoTracks);
    }
  }, [camOn, stream]);

  // Handle audio analysis whenever mic or camera toggles
useEffect(() => {
  if (!stream) return;

  if (micOn) {
    initAudioAnalysis();  // Instantly restart bars
  } else {
    cleanupAudioAnalysis(); // Stop when muted
  }

  return cleanupAudioAnalysis;
}, [micOn, stream]);


  const getBarHeight = (index, level) => {
    const baseHeight = 2;
    const maxHeight = [13, 16, 13];
    const sensitivity = [1.5, 1.6, 1.5];
    const height = baseHeight + (level / 255) * maxHeight[index] * sensitivity[index];
    return Math.min(maxHeight[index], height);
  };

  return (
    <div className="flex justify-center h-[330px] w-[480px]">
      <div className="bg-black rounded-xl w-full h-full relative flex justify-center items-center overflow-hidden">
        {/* Mic indicator */}
        <div className="absolute top-3 right-3 bg-[#293042] z-10 rounded-full flex items-center justify-center h-8 w-8 gap-[3px]">
          {!micOn ? (
            <img src="/controls/micoff.png" alt="Mic Off" className="w-5 h-5" />
          ) : (
            [0, 1, 2].map((index) => (
              <div
                key={index}
                className="w-[3px] rounded-sm bg-blue-200 transition-all duration-75"
                style={{
                  height: `${getBarHeight(index, audioLevel)}px`,
                }}
              />
            ))
          )}
        </div>

        {/* Video or Avatar */}
        {camOn && stream ? (
          <div className="transform scale-x-[-1]">
            <video
              ref={videoRef}
              autoPlay
              muted
              playsInline
              className="w-full h-full object-cover"
            />
          </div>
        ) : (
          <div className="relative flex justify-center items-center">
            <span className="text-white text-2xl font-bold bg-purple-600 w-14 h-14 rounded-full flex justify-center items-center">
              KA
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
