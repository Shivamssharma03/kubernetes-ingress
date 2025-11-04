
"use client";
import React from "react";
import { useSearchParams, useRouter } from "next/navigation";
import TotalMeetings from "./overview/TotalMeetings";
import History from "./overview/History";
import OrgApproval from "./overview/OrgApproval";
import CreateMeeting from "./overview/CreateMeeting";
import MeetingBox from "./overview/MeetingBox";



const SuperAdmin = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const isCreateMeeting = searchParams.get("create") === "true";

  const openCreateMeeting = () => {
    router.push("?create=true"); // push to browser history
  };

  return (
    <div className="flex py-4 px-8 border h-full justify-center items-center gap-8 ">
      <div className="flex w-full mx-auto h-full gap-8">
        {/* Left section */}
        <div className="flex flex-col gap-4 h-full w-[95%] ">
          <TotalMeetings/>
          <History/>
          <OrgApproval/>
        </div>

        {/* Right section */}
        <div className="w-[90%] mx-auto  h-full overflow-x-auto">
          {isCreateMeeting ? (
            <CreateMeeting/>
          ) : (
            <MeetingBox onCreateClick={openCreateMeeting} />
          )}
          
        </div>
      </div>
    </div>
  );
};

export default SuperAdmin;

