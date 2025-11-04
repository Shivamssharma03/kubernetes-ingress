"use client";
import Image from "next/image";
import { useState,useEffect } from "react";
import { useRouter } from "next/navigation";
import UpdateDetails from "./UpdateDetails";
import { api } from "@/lib/apiClient";

const KYCNotice = () => {
  const [kycStatus, setKycStatus] = useState(null); 
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  useEffect(() => {
    const fetchUserKYC = async () => {
      try {
        const token = localStorage.getItem('token'); 
        const response = await api.get('/api/user/me',
        );

        const status = response?.data?.user?.kycStatus;
        console.log(status)
        setKycStatus(status);
      } catch (error) {
        console.error('Error fetching KYC:', error);
        setKycStatus(null);
      } finally {
        setLoading(false);
      }
    };

    fetchUserKYC();
  }, []);

   const [showPopup, setShowPopup] = useState(false);

  // const handleCompleteProfile = () => {
  //   localStorage.setItem("kycDone", "true");
  //   router.push("/dashboard/home");
  // };
   const handleCompleteProfile = () => {
    // Instead of routing, we show popup now
    setShowPopup(true);
  };
  const handleClosePopup = () => {
    setShowPopup(false); // 👈 closes popup and shows KYC again
  };

  return (
    <>
    <div className="p-10 flex h-[40%]  justify-end">
      <div className="relative bg-white shadow-lg rounded-2xl w-full max-w-3xl overflow-hidden">
        {/* Top section with icon, text, and profile image */}
        <div className="flex justify-end mr-10 h-[60%] items-center space-x-4 p-6">
          {/* Video Icon */}
          <div className="absolute left-0  top-1/3 -translate-y-1/2 h-[60%]">
            <Image
              src="/video.png"
              alt="Video Icon"
              width={150}
              height={150}
              className="h-full w-auto object-contain"
            />
          </div>

          {/* Welcome Text */}
          <h2 className="text-3xl font-medium text-gray-900">
            Welcome John Doe
          </h2>

          {/* Profile Image */}
          <div className="flex-shrink-0">
            <Image
              src="/avatar.png" // Replace with your profile image path
              alt="Profile"
              width={50}
              height={50}
              className="rounded-full"
            />
          </div>
        </div>

        {/* Bottom Banner (Overlapping like in screenshot) */}
        {/* <div className="absolute bottom-0 left-0 w-full bg-[#BF8E01] text-white flex justify-between items-center px-6 py-1 rounded-b-2xl">
          <div className="flex items-center space-x-6">
            <Image
              src="/info.png"
              alt="KYC Icon"
              width={30}
              height={30}
              className="object-contain"
            />
            <p className="text-xs">
              <span className="font-semibold">Action required:</span> Complete
              KYC to gain full access to the platform
            </p>
          </div>
           <button
              onClick={handleCompleteProfile}
              className="bg-[#007AFF] text-white text-sm p-4 py-3 rounded-md hover:bg-blue-500"
            >
              Complete profile
            </button>
        </div> */}
              {kycStatus === 'not_started' && (
        <div className="absolute bottom-0 left-0 w-full bg-[#BF8E01] text-white flex justify-between items-center px-6 py-1 rounded-b-2xl">
          <div className="flex items-center space-x-6">
            <Image
              src="/info.png"
              alt="KYC Icon"
              width={30}
              height={30}
              className="object-contain"
            />
            <p className="text-xs">
              <span className="font-semibold">Action required:</span> Complete
              KYC to gain full access to the platform
            </p>
          </div>
          <button
            onClick={handleCompleteProfile}
            className="bg-[#007AFF] text-white text-sm p-4 py-3 rounded-md hover:bg-blue-500"
          >
            Complete profile
          </button>
        </div>
      )}

      {/* Show this if KYC is PENDING */}
      {kycStatus === 'pending' && (
        <div className="absolute bottom-0 left-0 w-full bg-yellow-100 text-yellow-900 text-sm text-center py-2">
          Your KYC approval is pending
        </div>
      )}

     
      </div>
    </div>
     {showPopup && (
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <UpdateDetails onClose={() => setShowPopup(false)}>
        </UpdateDetails>

      </div>
  
        
      )}
      </>
  );
};

export default KYCNotice;
