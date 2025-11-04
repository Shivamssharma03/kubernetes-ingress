import { useEffect, useRef } from 'react';

export default function ParticipantTile({ participant }) {
  const videoRef = useRef();

  useEffect(() => {
    participant.tracks.forEach((pub) => {
      if (pub.track && pub.kind === 'video') {
        pub.track.attach(videoRef.current);
      }
    });
  }, [participant]);

  return (
    <div className="relative bg-black rounded overflow-hidden">
      <video ref={videoRef} autoPlay className="w-full h-full object-cover" />
      <div className="absolute bottom-2 left-2 bg-black bg-opacity-50 text-white px-2 rounded">
        {participant.identity}
      </div>
    </div>
  );
}
