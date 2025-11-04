'use client'; // if using Next.js app directory

import { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FiCamera } from "react-icons/fi";

export default function ProfileForm() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    designation: '',
    institution: '',
    linkedin: '',
  });

  const [profileImage, setProfileImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  const handleInputChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfileImage(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      data.append(key, value);
    });

    if (profileImage) {
      data.append('profileImage', profileImage);
    }

    try {
      const res = await fetch('https://dummyapi.com/submit-profile', {
        method: 'POST',
        body: data,
      });

      if (res.ok) {
        toast.success('Form submitted successfully!');
      } else {
        toast.error('Something went wrong!');
      }
    } catch (err) {
      console.error(err);
      toast.error('Submission failed!');
    }
  };

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />

      <form
        onSubmit={handleSubmit}
        className="max-w-md w-full rounded-md h-full bg-[#201B1D] px-8 py-7 flex flex-col justify-start items-center gap-4 text-sm text-white"
      >
        {/* Profile Image Upload */}
        <div className="flex justify-around w-full items-center gap-2">
          <button
            type="button"
            className="border text-white border-white bg-gray-700  py-1 px-6 rounded-lg text-sm hover:bg-gray-500 transition"
          >
            Upload Profile
          </button>
          <label className="relative cursor-pointer w-28 h-28 rounded-full overflow-hidden group">
  <input
    type="file"
    accept="image/*"
    className="hidden"
    onChange={handleImageChange}
  />
  <div className="w-full h-full rounded-full overflow-hidden border-2 border-gray-400 relative">
    <img
      src={
        previewUrl ||
        'https://cdn-icons-png.flaticon.com/512/149/149071.png' // default profile image
      }
      alt="Preview"
      className="w-full h-full object-cover"
    />
    <div className="absolute inset-0 flex items-center justify-center ">
      <FiCamera className="text-black text-xl" />
    </div>
  </div>
</label>

        </div>

        {/* First Name */}
        <div className="flex flex-col w-full">
          <label className="text-base mb-1">First Name</label>
          <input
            name="firstName"
            placeholder='Enter first name'
            value={formData.firstName}
            onChange={handleInputChange}
            required
            className="bg-transparent text-sm border border-white px-1 py-1 rounded-lg outline-none"
          />
        </div>

        {/* Last Name */}
        <div className="flex flex-col w-full">
          <label className="text-base mb-1">Last Name</label>
          <input
            name="lastName"
            placeholder='Enter last name'
            value={formData.lastName}
            onChange={handleInputChange}
            required
            className="bg-transparent text-sm border border-white px-1 py-1 rounded-lg outline-none"
          />
        </div>

        {/* Designation */}
        <div className="flex flex-col w-full">
          <label className="text-base mb-1">Designation</label>
          <select
            name="designation"
            value={formData.designation}
            onChange={handleInputChange}
            required
            className="bg-[#201B1D] text-sm border border-white px-1 py-1 rounded-lg outline-none "
          >
            <option value="">Select</option>
            <option value="Individual">Individual</option>
            <option value="Organization">Organization</option>
            <option value="College">College</option>
          </select>
        </div>

        {/* Institution */}
        <div className="flex flex-col w-full">
          <label className="text-base mb-1">Affiliated Institution</label>
          <input
            name="institution"
            placeholder='Institution name'
            value={formData.institution}
            onChange={handleInputChange}
            required
            className="bg-transparent border text-sm border-white px-1 py-1 rounded-lg outline-none"
          />
        </div>

        {/* LinkedIn */}
        <div className="flex flex-col w-full">
          <label className="text-base mb-1">LinkedIn (Optional)</label>
          <input
            name="linkedin"
            value={formData.linkedin}
            onChange={handleInputChange}
            placeholder="https://linkedin.com/in/username"
            className="bg-transparent border text-sm border-white px-1 py-1 rounded-lg outline-none"
          />
        </div>

        {/* Submit */}
        <div className='flex w-full justify-end px-2'>

        <button
          type="submit"
          className="mt-2 border border-white bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-500 transition"
        >
          Join Meeting
        </button>
        </div>
      </form>
    </>
  );
}
