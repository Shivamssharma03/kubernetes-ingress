"use client";

import React, { useState } from "react";
import { Switch } from "@headlessui/react";
import { MdContentPaste } from "react-icons/md";
import { FaCirclePlus } from "react-icons/fa6";
import { SiGooglemeet } from "react-icons/si";
import { useRouter } from "next/navigation";
import { useMeetingStore } from "@/store/meetingStore";
import { useAuth } from "@/context/AuthContext";
import { api } from "@/lib/apiClient";

const CreateMeeting = () => {
  const router = useRouter();
  const setMeeting = useMeetingStore((s) => s.setMeeting);
  const {token,user } = useAuth()

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "2025-08-12",
    roles: ["Admin", "Expert", "Guest"],
    password: "",
    isPublic: true,
    category: "Product launch",
    price: "0.00",
    accessOverride: true,
  });

  const categories = [
    "Seminar",
    "Workshop",
    "Training program",
    "Product launch",
  ];
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
if (!token) {
      setError("You must be logged in to create a meeting");
      return;
    }

      try {
      // ✅ Use api client, token is automatically attached by interceptor
      const { data } = await api.post("/api/meeting/create", formData);

      if (!data.success) throw new Error(data.message || "Failed to create");

      setMeeting(data.meeting);
      router.push(`/meeting/${data.meeting.roomCode}`);
    } catch (err) {
      console.error("Error creating meeting:", err);
      setError(err.message || "Error creating meeting");
    } finally {
      setLoading(false);
    }
  
  };

  const invitedUsers = [
    {
      name: "John Doe",
      role: "Anchor",
      color: "bg-[#2572ED]",
      image: "/avatar1.png",
    },
    {
      name: "Breian Doe",
      role: "Expert",
      color: "bg-green-500",
      image: "/avatar2.png",
    },
    {
      name: "Jason Doe",
      role: "Admin",
      color: "bg-red-500",
      image: "/avatar3.png",
    },
  ];

  return (
    <div className="h-full w-full flex items-center justify-center">
      <div className="bg-white rounded-lg h-full overflow-scroll shadow-md w-full max-w-md p-6 flex flex-col items-center justify-center gap-2">
        {/* Top Icons */}
        <div className="flex items-center justify-between w-full my-6 py-4">
          <div className="text-blue-200 text-6xl mb-2">
            <img src="/video.png" alt="" className="h-24 w-40" />
          </div>

          <div className="flex flex-col justify-end gap-5">
            <img
              src="/avatar.png"
              alt="User"
              className="w-14 h-14 rounded-full mx-3"
            />
            <button className="text-sm border px-3 py-2 rounded-lg text-white bg-[#007AFF] hover:bg-blue-500">
              Edit profile
            </button>
          </div>
        </div>

        {/* Paste meeting ID */}
        <div className="flex items-center justify-center bg-[#2E3038C7] w-44 rounded-lg py-1 px-1">
          <input
            type="text"
            placeholder="Paste meeting ID"
            className="outline-none rounded-md px-2 py-1 text-sm w-36 text-white placeholder-white"
          />
          <button className="rounded-md text-sm w-full">
            <MdContentPaste size={15} color="white" />
          </button>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 justify-center items-center w-full my-2">
          <button
            className="border bg-[#1978ED24] px-2 flex justify-center items-center gap-1 border-[#1978ED] text-blue-500 text-xs py-2 rounded-md"
            onClick={handleSubmit}
            disabled={loading}
          >
            <FaCirclePlus size={15} color="blue" />{" "}
            <span>{loading ? "Creating..." : "Create Meeting"}</span>
          </button>
          <button className="bg-[#1978ED] text-white flex justify-center items-center gap-1 py-2 px-2 rounded-md text-xs">
            <SiGooglemeet size={15} color="white" />{" "}
            <span className="w-full">Schedule meeting</span>
          </button>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="w-[86%] flex justify-center items-center gap-4 flex-col my-3"
        >
          {/* Title */}
          <div className="w-full">
            <label className="text-sm ">Title</label>
            <input
              type="text"
              placeholder="e.g Panel A"
              className="w-full rounded-md px-3 py-2 mt-1 text-[14px] bg-[#EFF1F3] outline-none"
              value={formData.title}
              onChange={(e) => handleChange("title", e.target.value)}
            />
          </div>

          {/* Description */}
          <div className="w-full">
            <label className="text-sm ">Description</label>
            <textarea
              placeholder="e.g Quantum computing"
              className="w-full rounded-md px-3 py-2 mt-1 text-[14px] bg-[#EFF1F3] outline-none"
              value={formData.description}
              onChange={(e) => handleChange("description", e.target.value)}
            />
          </div>

          {/* Date */}
          <div className="w-full">
            <label className="text-sm ">Schedule Date</label>
            <input
              type="date"
              className="w-full rounded-md px-3 py-2 mt-1 text-[14px] bg-[#EFF1F3] outline-none"
              value={formData.date}
              onChange={(e) => handleChange("date", e.target.value)}
            />
          </div>

          {/* Invited Roles */}
          <div className="w-full h-full">
            <h2 className="text-sm font-semibold text-gray-700 mb-2">
              Invited Roles
            </h2>
            <div className="bg-[#EFF1F3] rounded-xl py-2 px-4 grid grid-cols-2 gap-3 text-xs">
              {invitedUsers.map((user, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-4 bg-[#8690A3] text-[#00000085] rounded-full py-2 px-1"
                >
                  <div className="w-10 h-9 rounded-full overflow-hidden">
                    <img
                      src="/avatar.png"
                      alt={user.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <span
                      className={`font-semibold px-2 py-0.5 text-[9px] rounded-full w-fit ${user.color} text-white`}
                    >
                      {user.role}
                    </span>
                    <span className="font-medium text-gray-200 text-[12px]">
                      {user.name}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Password */}
          <div className="w-full">
            <label className="text-sm ">Password</label>
            <input
              type="password"
              placeholder="Password protected"
              className="w-full rounded-md px-3 py-2 mt-1 text-[14px] bg-[#EFF1F3] outline-none"
              value={formData.password}
              onChange={(e) => handleChange("password", e.target.value)}
            />
          </div>

          {/* Public Switch */}
          <div className="flex items-center gap-2 w-full">
            <label className="text-sm ">Public</label>
            <Switch
              checked={formData.isPublic}
              onChange={() => handleChange("isPublic", !formData.isPublic)}
              className={`${
                formData.isPublic ? "bg-[#2572ED]" : "bg-gray-300"
              } relative inline-flex h-6 w-11 items-center rounded-full`}
            >
              <span className="inline-block h-4 w-4 transform bg-white rounded-full transition-transform translate-x-1" />
            </Switch>
          </div>

          {/* Category */}
          <div className="w-full">
            <label className="text-sm">Category</label>
            <select
              className="w-full rounded-md px-3 py-2 mt-1 text-[14px] bg-[#EFF1F3] outline-none"
              value={formData.category}
              onChange={(e) => handleChange("category", e.target.value)}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Payment */}
          <div className="w-full">
            <p className="my-4 text-sm">Payment Option</p>
            <label className="text-sm ">Joining Price</label>
            <input
              type="number"
              step="0.01"
              className="w-full rounded-md px-3 py-2 mt-1 text-[14px] bg-[#EFF1F3] outline-none"
              value={formData.price}
              onChange={(e) => handleChange("price", e.target.value)}
            />
          </div>

          {/* Access Override */}
          <div className="flex items-center gap-2 w-full">
            <label className="text-sm ">Access override</label>
            <Switch
              checked={formData.accessOverride}
              onChange={() =>
                handleChange("accessOverride", !formData.accessOverride)
              }
              className={`${
                formData.accessOverride ? "bg-[#2572ED]" : "bg-gray-300"
              } relative inline-flex h-6 w-11 items-center rounded-full`}
            >
              <span className="inline-block h-4 w-4 transform bg-white rounded-full transition-transform translate-x-1" />
            </Switch>
          </div>

          {/* Submit Button */}
          <button
            className="bg-[#2572ED] text-white w-full py-2 rounded-md"
            type="submit"
            disabled={loading}
          >
            {loading ? "Creating..." : "Create"}
          </button>

          {error && <p className="text-red-600 text-sm">{error}</p>}
        </form>
      </div>
    </div>
  );
};

export default CreateMeeting;
