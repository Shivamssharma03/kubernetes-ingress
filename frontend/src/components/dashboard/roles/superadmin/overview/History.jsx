'use client';

import React from 'react';
import { FaCircle } from 'react-icons/fa';
import { RiTimeLine } from "react-icons/ri";


const historyData = [
  {
    type: 'Meeting',
    description: 'In this lecture you will discuss about AI and how\nGAN works.',
  },
  {
    type: 'Document',
    description: 'In this lecture you will discuss about AI and how\nGAN works.',
  },
];

export default function History() {
  return (
    <div className="w-full rounded-xl bg-white shadow-md p-4 h-full">
      <h2 className="text-[16px] font-semibold text-[#000000A1] mb-4">History</h2>

      <div className="flex flex-col gap-4 py-3 my-2">
        {historyData.map((item, idx) => (
          <div key={idx} className="flex items-start gap-3">
            {/* "Today" text only for the first item */}
            <div className="w-[50px] text-xs text-gray-500 font-semibold">
              {idx === 0 ? 'Today' : ''}
            </div>

            {/* Timeline + Content */}
            <div className="relative pl-4">
              {/* Vertical Line */}
              <div className="absolute left-1 top-3 bottom-0 w-px my-1 bg-gray-200" />

              {/* Dot */}
              <RiTimeLine color='#1978ED' size={15}  className="absolute -left-1 top-1 text-blue-500 text-[8px] my-1" />

              {/* Content */}
              <div className="ml-4">
                <h3 className="font-semibold text-sm text-gray-800">{item.type}</h3>
                <p className="text-xs text-gray-600 whitespace-pre-line">{item.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
