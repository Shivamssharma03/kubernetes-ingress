import React from "react";
import Image from "next/image";

export default function NoChat() {
  return (
    <div className="flex flex-col justify-center h-full items-center gap-2">
        <Image
          src="/chat.png"
          alt="No Chat"
          width={200}
          height={200}
        />
      <p className="text-center text-[#EFF0FA] text-2xl font-semibold">Start a conversation</p>
      <p className="text-sm text-center text-[#C5C6D0]">
        There are no messages yet .Start a conversation by sending a message.{" "}
      </p>
    </div>
  );
}
