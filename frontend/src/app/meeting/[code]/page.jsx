"use client";
import MeetingPreview from "@/components/meeting/preview/MeetingPreview";
import MeetingRoom from "@/components/meeting/room/MeetingRoom";
import { use } from "react";

export default function MeetingRoomPage({ params }) {
  const { code } = use(params); 
  return <MeetingPreview roomCode={code} />;
}