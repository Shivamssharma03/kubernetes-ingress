

'use client';
import React, { useRef } from 'react';
import { FaVideo } from 'react-icons/fa';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { FaCirclePlus } from "react-icons/fa6";
import { SiGooglemeet } from "react-icons/si";
import { MdContentPaste } from "react-icons/md";
import Image from "next/image";

// Dummy dynamic data (simulate backend response)
const dummyUser = {
  name: 'John Doe',
  avatarUrl: '/avatar.png',
};

const dummyMeetings = [
  {
    time: 'Today at 4:30',
    title: 'GAN Research',
    description: 'In this lecture you will discuss about AI and how GAN works.',
  },
  {
    time: 'Today at 6:00',
    title: 'NLP Deep Dive',
    description: 'Exploring transformer architectures and applications.',
  },
  {
    time: 'Tomorrow at 10:00',
    title: 'Blockchain 101',
    description: 'An overview of blockchain for beginners.',
  },
  {
    time: 'Tomorrow at 2:00',
    title: 'Ethics in AI',
    description: 'Understanding the importance of ethical AI models.',
  },
];

const MeetingBox = ({
  user = dummyUser,
  liveMeetings = dummyMeetings,
  upcomingMeetings = dummyMeetings,
 onCreateClick }) => {
  const liveRef = useRef(null);
  const upcomingRef = useRef(null);

  const scroll = (ref, direction) => {
    if (ref.current) {
      const container = ref.current;
      const scrollAmount = container.offsetWidth * 0.7;
      container.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className=" w-full py-6 h-full flex flex-col gap-6 bg-white rounded-xl font-poppins">
      {/* Header */}
      <div className="flex items-center justify-end gap-6 mx-4">
        <h2 className="text-[32px] font-light ">Welcome {user.name}</h2>
        <img
          src={user.avatarUrl}
          alt="User"
          className="w-10 h-10 rounded-full"
        />
      </div>

      {/* Camera + Input + Buttons */}
      <div className="flex items-center justify-between w-full -b-2 pb-8 border-[#00000038]">
        <div className="text-blue-200 text-6xl mb-2">
          <Image
            src="/video.png"
            alt="Video Icon"
            width={150}
            height={150}
            />
        </div>

        <div className="flex flex-col gap-2 w-[63%] h-full  items-end justify-center mt-2 mx-4 ">
          {/* <div className="flex items-center bg-[#2E3038C7] w-44 rounded-lg py-1 px-1">
            <input
              type="text"
              placeholder="Paste meeting ID"
              className="outline-none rounded-md px-2 py-1 text-sm w-36 text-white placeholder-white "
            />
            <button className="rounded-md text-sm w-full"><MdContentPaste size={15}  color='white'/></button>
          </div> */}
          <div className="flex gap-3 w-full">
            <button   onClick={onCreateClick} className="border bg-[#1978ED24] flex justify-center items-center gap-1 border-[#1978ED] text-blue-500 text-xs py-2 rounded-md  text-center w-full">
              <FaCirclePlus size={15} color='blue'/> <span>Create Meeting</span>
            </button>
            <button className="bg-[#1978ED24] border border-[#1978ED]  flex justify-center items-center gap-1 text-blue-500 py-2 px-1  rounded-md text-xs  text-center w-full">
              <SiGooglemeet size={15} color='blue'/> <span className='w-full'> Schedule meeting</span>
            </button>
          </div>
        </div>
      </div>

      {/* Reusable Meeting Section */}
      {[
        { title: 'Live meetings', data: liveMeetings, ref: liveRef },
        { title: 'Upcoming meetings', data: upcomingMeetings, ref: upcomingRef },
      ].map((section, index) => (
        <div key={index} className="flex flex-col h-full gap-4 ml-4 mr-1">
          {/* Header with Buttons */}
          <div className="flex justify-between items-center">
            <h3 className="text-[16px] font-semibold text-[#000000A1]">{section.title}</h3>
            <div className="flex gap-2 text-gray-600  text-xl mr-1">
              <button onClick={() => scroll(section.ref, 'left')} className='bg-gray-500 hover:bg-gray-400  p-1 rounded-full'>
                <FiChevronLeft  color='white'/>
              </button>
              <button onClick={() => scroll(section.ref, 'right')} className='bg-gray-500 hover:bg-gray-400  p-1 rounded-full'>
                <FiChevronRight color='white'/>
              </button>
            </div>
          </div>

          {/* Carousel Container */}
          <div
            ref={section.ref}
            className="flex gap-4 overflow-hidden  h-full scroll-smooth"
          >
            {section.data.map((meeting, idx) => (
              <div
                key={idx}
                className="w-[70%] bg-[#2E3038]   text-white rounded-xl p-4 justify-evenly flex flex-col gap-2 shrink-0"
              >
                
                <p className="text-[12px]  text-gray-today">{meeting.time}</p>
                <h4 className="text-[14px] font-bold text-white">{meeting.title}</h4>
                <p className="text-[12px] text-[#C5C6D0]">{meeting.description}</p>
                <button className="mt-2 w-fit px-3 py-1 bg-[#007AFF] text-white text-sm rounded-md">
                  Join
                </button>
                
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default MeetingBox;
