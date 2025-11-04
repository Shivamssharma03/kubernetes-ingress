// components/Overview/OrgApproval.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const OrgApproval = () => {
  const [approvals, setApprovals] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPendingUsers = async () => {
    try {
      const response = await axios.get("/api/admin/pendingUsers", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      setApprovals(response.data.data || []);
    } catch (error) {
      console.error("Failed to fetch pending users:", error);
      toast.error("Failed to load pending approvals", {
        position: "top-right",
        autoClose: 3000,
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPendingUsers();
  }, []);

  const handleApprove = async (userId) => {
    try {
      const response = await axios.patch(
        "/api/admin/approveKyc",
        { userId },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (response.data.success) {
        toast.success("User approved successfully!", {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
        });
        setApprovals(approvals.filter(user => user._id !== userId));
      } else {
        toast.error(response.data.message || "Approval failed", {
          position: "top-right",
          autoClose: 3000,
        });
      }
    } catch (error) {
      console.error("Approval error:", error);
      toast.error(error.response?.data?.message || "Failed to approve user", {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  return (
    // <ToastContainer>

    <div className="bg-white p-4  rounded-lg shadow w-full h-full">
      <h2 className="text-[16px] text-[#000000A1] font-semibold mb-4">
        Organization Approval
      </h2>

      {loading ? (
        <p className="text-sm text-gray-400">Loading...</p>
      ) : approvals.length === 0 ? (
        <p className="text-sm text-gray-500">No pending approvals.</p>
      ) : (
        approvals.map((user) => (
          <div key={user._id} className="flex  px-4 justify-between items-center mb-3">
            <div>
              <div className="flex gap-3 items-center py-2">
                <p className="font-medium text-sm">{user.username}</p>
                <p className="font-medium text-[10px] bg-gray-600 text-white py-1 px-2 rounded-full">
                  {user.role}
                </p>
              </div>
              <p className="text-gray-500 text-xs px-1">{user.email}</p>
            </div>
            <button 
              onClick={() => handleApprove(user._id)}
              className="px-4 py-1 my-2 text-sm text-blue-400 bg-blue-200 rounded-lg  transition-colors"
              >
              Approve
            </button>
          </div>
        ))
      )}
            <ToastContainer position="top-right" />

    </div>

  );
};

export default OrgApproval;