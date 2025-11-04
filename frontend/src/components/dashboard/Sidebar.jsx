"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const Sidebar = () => {
  const pathname = usePathname();

  const [settingsOpen, setSettingsOpen] = useState(false);


  const navItems = [
    { name: "Dashboard", href: "/dashboard", icon: "/dashicon.png" },
    {
      name: "Recordings",
      href: "/recordings",
      icon: "/recordingicon.png",
    },
    {
      name: "Whiteboard",
      href: "/whiteboard",
      icon: "/whiteboardicon.png",
    },
    {
      name: "Reports",
      href: "/reports",
      icon: "/reporticon.png",
    },
    {
      name: "User & Roles Management",
      href: "/roles",
      icon: "/usericon.png",
    },
  ];

  return (
    <aside className="w-64 h-full  bg-[#2F2F2F]  text-white flex flex-col items-start p-1">
      {/* Logo Section */}
      <div className="flex flex-col mb-4  w-full">
        <Image
          src="/images/logo.png"
          alt="Logo"
          width={70}
          height={70}
          className="rounded-full"
        />
      </div>
      <div className="flex items-center justify-center ml-4 mb-6">
        <span className="text-sm w-full ">
          <Image
            src="/sidebaravatar.png"
            alt="User Avatar"
            width={30}
            height={30}
            className="rounded-full inline-block mr-2"
          />
          User!
        </span>
      </div>
      {/* Navigation Links */}
      <nav className="w-full">
        <ul className="space-y-2 text-sm">
          {navItems.map((item) => (
            <li key={item.name}>
              <Link
                href={item.href}
                className={`relative flex items-center gap-2 pl-6 py-2
    ${
      pathname === item.href
        ? "before:content-[''] before:absolute before:left-2 before:top-[10px] before:bottom-[10px] before:w-1 before:bg-[#007AFF]  rounded-r"
        : "hover:text-blue-400"
    }`}
              >
                <Image
                  src={item.icon}
                  alt={`${item.name} icon`}
                  width={20}
                  height={20}
                />
                {item.name}
              </Link>
            </li>
          ))}

          {/* Resources */}
          <li className="mt-6">
            <details className="pl-2 flex items-center gap-2 cursor-pointer">
              <summary className="flex items-center gap-4 pl-4 mb-3 ap-2">
                <Image
                  src="/resourceicon.png"
                  alt="Resources icon"
                  width={20}
                  height={20}
                />{" "}
                Resources
              </summary>
            </details>
          </li>

          {/* Settings */}
          <li>
            <button
              onClick={() => setSettingsOpen(!settingsOpen)}
              className="flex items-center  gap-2 px-1 justify-start py-2 w-full hover:text-blue-400 "
            >
              <span className="">{settingsOpen ? <img src="/arrowdown.png" className="h-2 w-3"></img> : <img src="/arrowright.png" className="h-5 w-4"></img>}</span>
              <Image src="/settingsicon.png" alt="Settings icon" width={20} height={20} />
              <p className="">Settings</p>
            </button>

            {settingsOpen && (
              <ul className="pl-10 mt-1 space-y-1">
                <li>
                  <Link
                    href="/dashboard/settings/sub-accounts"
                    className={`block py-1 ${
                      pathname === "/dashboard/settings/sub-accounts"
                        ? "text-blue-400"
                        : "hover:text-blue-300"
                    }`}
                  >
                    Sub Accounts
                  </Link>
                </li>
              </ul>
            )}
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
