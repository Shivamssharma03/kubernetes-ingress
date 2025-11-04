import React from 'react'
import Image from "next/image";

export default function Ai() {
  return (
    <button className="bg-green-500 text-white text-sm p-3 px-4 mr-8 rounded-full flex items-center gap-1">
          <Image src="/controls/ai.png" alt="Ask AI" width={20} height={20} />
          Ask AI
        </button>
  )
}
