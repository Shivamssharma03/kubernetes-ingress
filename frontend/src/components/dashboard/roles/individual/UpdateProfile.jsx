'use client';

import { useState } from 'react';
import { FiCamera, FiEye } from 'react-icons/fi';

export default function UpdateProfileModal({ onClose }) {
  const [formData, setFormData] = useState({
    email: '',
    entity: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [profileImage, setProfileImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfileImage(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Dummy submit logic
    console.log(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-[#1b151b] text-white rounded-lg p-8 flex flex-col md:flex-row gap-6 h-[70vh] overflow-auto">
        {/* Left: Form Content */}
        <div className="w-full md:w-2/3 flex flex-col justify-start gap-4">
          <h2 className="text-xl font-semibold mb-2">Update profile</h2>

          <div className="text-sm">
            <p className="mb-1">Email <span className="text-gray-400">conference@suite.com</span></p>
            <p>ID <span className="text-gray-400">Guest-39402</span></p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-3 mt-4 text-sm">
            {/* Email */}
            <div className="flex flex-col">
              <label>Email</label>
              <input
                type="email"
                name="email"
                placeholder="abc@email.com"
                value={formData.email}
                onChange={handleChange}
                className="bg-transparent border border-gray-600 rounded px-3 py-2 outline-none"
              />
            </div>

            {/* Entity */}
            <div className="flex flex-col">
              <label>Entity</label>
              <select
                name="entity"
                value={formData.entity}
                onChange={handleChange}
                className="bg-transparent border border-gray-600 rounded px-3 py-2 outline-none"
              >
                <option value="">Select</option>
                <option value="Individual">Individual</option>
                <option value="Organization">Organization</option>
                <option value="College">College</option>
              </select>
            </div>

            {/* New Password */}
            <div className="flex flex-col">
              <label>New Password</label>
              <input
                type="password"
                name="newPassword"
                placeholder="Enter password"
                value={formData.newPassword}
                onChange={handleChange}
                className="bg-transparent border border-gray-600 rounded px-3 py-2 outline-none"
              />
            </div>

            {/* Confirm Password */}
            <div className="flex flex-col relative">
              <label>Confirm password</label>
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm password"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="bg-transparent border border-gray-600 rounded px-3 py-2 pr-10 outline-none"
              />
              <FiEye className="absolute right-3 bottom-3 text-gray-400" />
            </div>

            {/* Buttons */}
            <div className="flex gap-4 mt-4">
              <button
                type="button"
                onClick={onClose}
                className="bg-gray-700 text-white px-4 py-2 rounded hover:bg-gray-600 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-[#7c3aed] text-white px-4 py-2 rounded hover:bg-purple-600 transition"
              >
                Update
              </button>
            </div>
          </form>
        </div>

        {/* Right: Profile Image */}
        <div className="w-full md:w-1/3 flex items-start justify-center md:items-start md:justify-end">
          <label className="relative cursor-pointer">
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageChange}
            />
            <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-gray-400">
              <img
                src={
                  previewUrl ||
                  'https://cdn-icons-png.flaticon.com/512/149/149071.png'
                }
                alt="Profile Preview"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 hover:opacity-100 transition">
              <FiCamera className="text-white text-xl" />
            </div>
          </label>
        </div>
      </div>
    </div>
  );
}
