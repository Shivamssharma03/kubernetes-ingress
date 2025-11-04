import { useEffect } from "react";
import Image from "next/image";
import { api } from "@/lib/apiClient";
import { useMeetingStore } from "@/store/meetingStore";

const ParticipantName = ({ onStart }) => {
  // ✅ Get name + setter from Zustand
  const name = useMeetingStore((state) => state.name);
  const setName = useMeetingStore((state) => state.setName);

  // ✅ Fetch logged-in user name from /user/me using api client
  useEffect(() => {
    const fetchUserName = async () => {
      try {
        const data  = await api.get("/api/user/me");
        console.log("data",data)
        setName(data.data?.user.username || "Guest");
      } catch (err) {
        console.error("Error fetching user name:", err);
        setName("Guest");
      }
    };
    fetchUserName();
  }, [setName]);

  return (
    <div className="flex justify-center mt-6 px-4 w-full gap-6">
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
        className="px-3 py-2 rounded-lg w-72 border-none outline-none text-white bg-[#191B23]"
      />
      <button
        onClick={() => onStart(name)}
        className="bg-blue-600 px-4 py-2 rounded-lg text-white hover:bg-blue-500 flex justify-center items-center gap-2"
      >
        <Image src="/controls/startmeet.png" alt="Start" width={26} height={26} />
        Start Meeting
      </button>
    </div>
  );
};

export default ParticipantName;
