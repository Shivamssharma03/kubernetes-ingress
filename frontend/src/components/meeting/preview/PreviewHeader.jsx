// components/meeting/MeetingHeader.jsx
import Image from "next/image";

const PreviewHeader = () => {
  return (
    <div className="text-center   mb-14">
      <div className="flex flex-col items-center justify-center">

      <h1 className="text-3xl font-semibold text-white">AI for Sustainable Cities</h1>
      <p className="text-[#FFFFFF] w-[85%] text-centermt-1">
        In this lecture you will discuss about AI and how GAN works.
      </p>
      </div>
      <div className="flex justify-center mt-6">
        <div className="flex items-center space-x-[-10px]">
          <Image src="/avatar.png" alt="avatar" width={40} height={40} className="rounded-full border-2 border-white" />
          <Image src="/avatar.png" alt="avatar" width={40} height={40} className="rounded-full border-2 border-white" />
          <Image src="/avatar.png" alt="avatar" width={40} height={40} className="rounded-full border-2 border-white" />
          <span className="text-sm text-white bg-[#2572ED] rounded-full px-2">+20</span>
        </div>
      </div>
    </div>
  );
};

export default PreviewHeader;
