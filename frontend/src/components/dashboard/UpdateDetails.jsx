
"use client";

import { useState,useEffect } from "react";
import { RxCross2 } from "react-icons/rx";
import { SlCloudUpload } from "react-icons/sl";
import { FiCamera } from "react-icons/fi";
import { FiCheckCircle } from "react-icons/fi";
import { useRouter } from 'next/navigation';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function UpdateDetails({ onClose }) {
   const [user, setUser] = useState(null);
   const router = useRouter()
   const [loading, setLoading] = useState(false);
  


   useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          console.warn("No token found");
          return;
        }

        const res = await fetch("/api/user/me", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) {
          throw new Error("Failed to fetch user");
        }

        const data = await res.json();
        setUser(data.user.id);
        
      } catch (err) {
        console.error("Error fetching user:", err.message);
      }
    };

    fetchUser();
  }, []);

  


  const [formData, setFormData] = useState({
    instituteName: "",
    role: "",
    instituteWebsite: "",
    registrationNumber: "",
    addressStreet:"",
    addressState:"",
    addressCity:"",
    addressCountry:"",
    officialEmailDomain: "",
    contactPersonName: "",
    contactPersonEmail: "",
    contactPersonPhone: "",
    numberOfUsersToOnboard: "",
    gstOrTaxId: "",
    preferredCommunication: "",
    acceptedTerms: false,
    profilePhoto: null,
    profilePreview: null,
    logoFile: null,

  });

   const handleProfileImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({
        ...prev,
        profilePhoto: file,
        profilePreview: URL.createObjectURL(file), // 👈 preview it locally
      }));
    }
  };
  const [logo, setLogo] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleRadioChange = (value) => {
    setFormData((prev) => ({ ...prev, preferredCommunication: value }));
  };

    const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({
        ...prev,
        logoFile: file,
      }));
    }
  };


  //   e.preventDefault();

  //   const body = new FormData();
  //   for (const key in formData) {
  //     body.append(key, formData[key]);
  //   }
  //   // if (logo) body.append("logo", logo);

  //   try {
  //     const res = await fetch("/api/update-details", {
  //       method: "POST",
  //       body: form,
  //     });
  //     const result = await res.json();
  //     console.log(result)
  //     if (res.ok) {
  //       alert("Profile updated successfully!");
  //     } else {
  //       alert(result.message || "Something went wrong.");
  //     }
  //   } catch (err) {
  //     console.error(err);
  //     alert("Error submitting form.");
  //   }
  // };
const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  const form = new FormData();

  const fields = {
    instituteName: formData.instituteName,
    role: formData.role,
    instituteWebsite: formData.instituteWebsite,
    registrationNumber: formData.registrationNumber,
    officialEmailDomain: formData.officialEmailDomain,
    contactPersonName: formData.contactPersonName,
    contactPersonEmail: formData.contactPersonEmail,
    contactPersonPhone: formData.contactPersonPhone,
    numberOfUsersToOnboard: formData.numberOfUsersToOnboard,
    gstOrTaxId: formData.gstOrTaxId,
    preferredCommunication: formData.preferredCommunication,
    acceptedTerms: formData.acceptedTerms.toString(),
    addressStreet: formData.addressStreet,
    addressCity: formData.addressCity,
    addressState: formData.addressState,
    addressCountry: formData.addressCountry,
  };

  Object.entries(fields).forEach(([key, value]) => {
    form.append(key, value || "");
  });

  if (formData.logoFile) {
    form.append("instituteLogo", formData.logoFile);
  }
  if (formData.profilePhoto) {
  form.append("profilePhoto", formData.profilePhoto);
}
  if (user) {
    form.append("userId",user);
  }
  

  try {
    const token = localStorage.getItem("token");

    const response = await fetch("/api/kyc/submit", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: form,
    });

    const data = await response.json();

    if (!response.ok) {
        toast.error(data?.error || "Failed to submit.");
      } else {
        toast.success("Form submitted! Please wait for approval.");

        // ✅ Auto-close after 3 seconds
         setTimeout(() => {
        if (onClose && typeof onClose === "function") {
          onClose();
        }
      }, 2000);
      }
  } catch (error) {
    console.error("Submission failed:", error.message);
    alert("Error submitting form.");
  }
  finally {
      setLoading(false);
    }
};

  return (
    <div className=" gap-4 px-4 py-4 bg-gradient-to-b from-[#f4f8f7] to-[#eaf3f4] flex justify-center font-poppins">
      <div className="w-[80%] p-6 md:p-6 flex flex-col justify-center gap-6 items-center">
        {/* Header */}
        <div className="flex justify-between items-start mb-5 px-5 w-full">
          <h2 className="sm:text-3xl text-xl font-medium ">Complete profile</h2>
          <div className="flex gap-4 items-center">
            <button className="px-4 py-2 border border-black rounded-lg hover:bg-gray-200 " onClick={onClose}>Cancel</button>
            <button
              onClick={handleSubmit}
              className="px-4 py-2 bg-[#2572ED] cursor-pointer hover:bg-[#258ced] text-white rounded-lg"
            >
              Update
            </button>
            <button className="text-xl font-bold text-white bg-[#2E303857] hover:bg-[#585c6857] py-2 px-3 rounded-lg " onClick={onClose}>
              <RxCross2 />
            </button>
          </div>
        </div>
        <div className="w-full h-[0px] border-1 border-[#2E3038] opacity-50 rounded-full"></div>

        {/* Profile Section */}
        <div className="w-[80%] flex flex-col gap-10">


          {/* Form Fields */}
          <form onSubmit={handleSubmit} >
            <div className="flex items-center gap-6 my-10">
              
              <div className="relative w-24 h-24">
               
                <img
                  src={formData.profilePreview || "/avatar.png"}
                  alt="avatar"
                  className="w-full h-full rounded-full object-cover"
                />
               
                <div
                  onClick={() => document.getElementById("profileImageInput").click()}
                  className="absolute inset-0 flex items-center justify-center rounded-full cursor-pointer"
                >
                  <FiCamera className="text-white text-2xl mt-3 bg-opacity-70 p-1 rounded-full hover:bg-opacity-70 transition" />
                </div>

                
                <input
                  type="file"
                  id="profileImageInput"
                  accept="image/*"
                  onChange={handleProfileImageChange}
                  className="hidden"
                />
              </div>

             
              <div className="mx-4 flex gap-7 justify-between">
                <div className="flex flex-col gap-3 items-start px-1">
                  <span className="font-semibold">Email</span>
                  <span className="font-semibold">Username</span>
                </div>
                <div className="flex flex-col gap-3 items-start px-1">
                  <span className="text-black">conference@suite.com</span>
                  <span className="text-black">organization</span>
                </div>
              </div>
            </div>
            <div className="grid my-8 grid-cols-1 md:grid-cols-2 gap-6 font-medium text-[12px]" >
              <div>
                <label className="block mb-1 font-medium text-[15px]">Institute Name</label>
                <input type="text" name="instituteName" value={formData.instituteName} onChange={handleChange} placeholder="Enter institute name" className="w-full border rounded-lg px-4 py-2" />
              </div>
              <div>
                <label className="block mb-1 font-medium text-[15px]">Role</label>
                <select name="role" value={formData.role} onChange={handleChange} className="w-full border rounded-lg px-4 py-2">
                  <option>Select type</option>
                  <option>Individual</option>
                  <option>Expert</option>
                  <option>Admin</option>
                  <option>Stakeholder</option>
                </select>
              </div>

              <div>
                <label className="block mb-1 text-[15px] font-medium">Institute instituteWebsite</label>
                <input type="url" name="instituteWebsite" value={formData.instituteWebsite} onChange={handleChange} placeholder="https://www.example.edu" className="w-full border rounded-lg px-4 py-2" />
              </div>
              <div>
                <label className="block mb-1 font-medium text-[15px]">Registration Number / Accreditation Code <span className="text-gray-400">(optional)</span></label>
                <input type="text" name="registrationNumber" value={formData.registrationNumber} onChange={handleChange} placeholder="Enter registration number" className="w-full border rounded-lg px-4 py-2 text-[#2E3038]" />
              </div>

              <div className="md:col-span-2">
                <label className="block mb-1 font-medium text-[15px]">Address</label>
                <input type="text" name="addressStreet" value={formData.addressStreet} onChange={handleChange} placeholder="Street Address" className="w-full border rounded-lg px-4 py-2 my-2 text-[#2E3038]" />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <input type="text" name="addressCity" value={formData.addressCity} onChange={handleChange} placeholder="City" className="w-full border rounded-lg px-4 py-2 text-[#2E3038]" />
                  <input type="text" name="addressState" value={formData.addressState} onChange={handleChange} placeholder="State" className="w-full border rounded-lg px-4 py-2 text-[#2E3038]" />
                  <input type="text" name="addressCountry" value={formData.addressCountry} onChange={handleChange} placeholder="Country" className="w-full border rounded-lg px-4 py-2 text-[#2E3038]" />
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="block mb-1 font-medium text-[15px]">Official Email Domain</label>
                <input type="text" name="officialEmailDomain" value={formData.officialEmailDomain} onChange={handleChange} placeholder="@university.edu" className="w-full border rounded-lg px-4 py-2 text-[#2E3038]" />
              </div>

              <div>
                <label className="block mb-1 font-medium text-[15px]">Contact Person Name</label>
                <input type="text" name="contactPersonName" value={formData.contactPersonName} onChange={handleChange} placeholder="Enter contact person name" className="w-full border rounded-lg px-4 py-2 text-[#2E3038]" />
              </div>
              <div>
                <label className="block mb-1 font-medium text-[15px]">Contact Person Email</label>
                <input type="email" name="contactPersonEmail" value={formData.contactPersonEmail} onChange={handleChange} placeholder="contact@university.edu" className="w-full border rounded-lg px-4 py-2 text-[#2E3038]" />
              </div>

              <div>
                <label className="block mb-1 font-medium text-[15px]">Contact Person Phone</label>
                <input type="tel" name="contactPersonPhone" value={formData.contactPersonPhone} onChange={handleChange} placeholder="+1 (555) 123-4567" className="w-full border rounded-lg px-4 py-2 text-[#2E3038]" />
              </div>
              <div>
                <label className="block mb-1 font-medium text-[15px]">Number of Users to Onboard</label>
                <input type="number" name="numberOfUsersToOnboard" value={formData.numberOfUsersToOnboard} onChange={handleChange} placeholder="100" className="w-full border rounded-lg px-4 py-2 text-[#2E3038]" />
              </div>

              <div className="md:col-span-2">
                <label className="block mb-1 font-medium text-[15px]">GST/Tax ID <span className="text-gray-400">(optional)</span></label>
                <input type="text" name="gstOrTaxId" value={formData.gstOrTaxId} onChange={handleChange} placeholder="Enter GST/Tax ID" className="w-full border rounded-lg px-4 py-2 text-[#2E3038]" />
              </div>

              {/* <div className="md:col-span-2">
              <label className="block mb-2 font-medium text-[15px]">Upload Institute Logo</label>
              <div className="w-full border-2 border-[#2E303838] rounded-lg p-6 py-12 text-center text-gray-500 text-sm flex flex-col justify-center">
                <input type="file" accept="image/*" onChange={handleLogoChange} className="hidden" id="logoUpload" />
                <label htmlFor="logoUpload" className="cursor-pointer">
                <div className="flex justify-center my-3 w-full"><SlCloudUpload  size={65}/></div> 
                  <p className="">Click to upload or drag and drop</p>
                  <p className="mt-1">PNG, JPG, or GIF (up to 10MB)</p>
                </label>
              </div>
            </div> */}
              <div className="md:col-span-2">
                <label className="block mb-2 font-medium text-[15px]">Upload Institute Logo</label>

                <div className="w-full border-2 border-[#2E303838] rounded-lg p-6 py-12 text-center text-gray-500 text-sm flex flex-col justify-center relative">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLogoChange}
                    className="hidden"
                    id="logoUpload"
                  />

                  <div className="flex flex-col items-center justify-center space-y-3">
                   
                    <label htmlFor="logoUpload" className="cursor-pointer flex flex-col items-center">
                      <SlCloudUpload size={65} className="" />
                      {!formData.logoFile && (
                        <>
                          <p className="mt-2">Click to upload or drag and drop</p>
                          <p className="text-xs mt-1">PNG, JPG, or GIF (up to 10MB)</p>
                        </>
                      )}
                    </label>

                    
                    {formData.logoFile && (
                      <div className="w-full flex flex-col items-center">
                      
                        <p className="text-green-600 font-medium">Logo uploaded successfully!</p>

                        
                        <label
                          htmlFor="logoUpload"
                          className="mt-4 px-4 py-2 rounded-lg text-sm cursor-pointer "
                        >
                          Upload Again!
                        </label>
                      </div>
                    )}
                  </div>
                </div>
              </div>


              <div className="md:col-span-2 my-4 text-[14px]">
                <h3 className="font-semibold mb-2">Optional Advanced Fields</h3>
                <div className="flex gap-8 my-3 items-center justify-between">
                  <label htmlFor="">Preferred Communication Method</label>
                  <div className="flex gap-6 text-[12px] text-[#293042] ">
                    <label><input type="radio" name="comm" value="email" checked={formData.preferredCommunication === "email"} onChange={() => handleRadioChange("email")} /> Email</label>
                    <label><input type="radio" name="comm" value="sms" checked={formData.preferredCommunication === "sms"} onChange={() => handleRadioChange("sms")} /> SMS</label>
                    <label><input type="radio" name="comm" value="whatsapp" checked={formData.preferredCommunication === "whatsapp"} onChange={() => handleRadioChange("whatsapp")} /> WhatsApp</label>
                  </div>
                  <label className="flex items-center gap-2 text-[15px]">
                    <input type="checkbox" name="billing" checked={formData.billing} onChange={handleChange} /> Add Billing Information
                  </label>
                </div>
              </div>

              <div className="md:col-span-2 mt-4 w-full gap-4">
                <div className="w-full h-[0px] border-1 border-[#2E3038] opacity-50 rounded-full my-8 "></div>
                <label className="flex items-center gap-2 text-sm text-[15px]">
                  <input type="checkbox" name="acceptedTerms" checked={formData.acceptedTerms} onChange={handleChange} />
                  I accept the <a href="#" className="text-blue-500 underline">Terms & Conditions</a> and <a href="#" className="text-blue-500 underline">Privacy Policy</a>
                </label>
              </div>
            </div>
          </form>
        </div>
      </div>
      {/* ✅ Loader text or spinner */}
     {loading && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black opacity-75">
    <div className="w-16 h-16 border-4 border-white border-t-blue-500 rounded-full animate-spin"></div>
  </div>
)}

      {/* ✅ Toast container */}
      <ToastContainer position="top-right" />
    </div>
  );
}
