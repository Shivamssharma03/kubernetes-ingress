// components/meeting/room/ChatPanel.jsx
import React, { useState, useRef } from 'react';
import Image from "next/image";
import { FiPaperclip, FiSmile, FiSend } from 'react-icons/fi';
import { RxCross2 } from "react-icons/rx";
import NoChat from './NoChat';


export default function ChatPanel({ onClose }) {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const fileInputRef = useRef();
  const [selectedFile, setSelectedFile] = useState(null);

  // const handleSendMessage = () => {
  //   if (newMessage.trim()) {
  //     setMessages([...messages, { text: newMessage, sender: 'You', time: new Date().toLocaleTimeString() }]);
  //     setNewMessage('');
  //   }
  // };
  const handleSendMessage = () => {
    if (!newMessage.trim() && !selectedFile) return;

    const messageData = {
      text: newMessage.trim(),
      file: selectedFile
        ? {
          name: selectedFile.name,
          url: URL.createObjectURL(selectedFile), // ✅ Create blob URL
        }
        : null,
      sender: 'You',
      time: new Date().toLocaleTimeString(),
    };

    setMessages([...messages, messageData]);
    setNewMessage('');
    setSelectedFile(null); // reset file after sending
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) setSelectedFile(file);
  };

  const removeFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="h-full flex flex-col bg-[#11131A] text-white py-3 rounded-xl">
      <div className="p-2 border-gray-700 flex justify-between items-center">
        <div className='flex  w-[90%] justify-around bg-[#191B23] py-[6px]  rounded-lg'>

        <h2 className="text-sm font-semibold active:bg-[#272A31] active:text-[#EFF0FA] text-[#8F9099] py-1 px-6 rounded">Chat</h2>
                <h2 className="text-sm font-semibold active:bg-[#272A31]  active:text-[#EFF0FA] text-[#8F9099] py-1 px-6 rounded">Polls</h2>
        <h2 className="text-sm font-semibold active:bg-[#272A31]   active:text-[#EFF0FA] text-[#8F9099] py-1 px-6 rounded">Q&A</h2>
        </div>

        <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-700">
          <Image src="/cross.png" alt="Close" width={14} height={14} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <NoChat/>
        ) : (
          messages.map((msg, index) => (
            <div key={index} className="flex flex-col">
              <div className="flex justify-between">
                <span className="font-medium text-blue-300">{msg.sender}</span>
                <span className="text-xs text-gray-400">{msg.time}</span>
              </div>
              <p className="text-sm">{msg.text}</p>
              {msg.file && (
                <a
                  href={msg.file.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-blue-400 underline break-all"
                >
                  📎 {msg.file.name}
                </a>
              )}

            </div>
          ))
        )}
      </div>
      {/* File Preview */}
      {selectedFile && (
        <div className="w-[90%] mx-auto flex items-center justify-between bg-[#1f212a] text-sm px-3 py-1 rounded">
          <span className="truncate">{selectedFile.name}</span>
          <button onClick={removeFile} className="text-red-400 text-sm">
            ✕
          </button>
        </div>
      )}

      {/* <div className="p-4 border border-red-700">
        <div className="flex gap-2">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type a message"
            className="flex-1 bg-gray-800 rounded px-3 py-2 text-sm focus:outline-none"
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
          />
          <button
            onClick={handleSendMessage}
            className="bg-blue-600 hover:bg-blue-700 px-3 py-2 rounded text-sm"
          >
            Send
          </button>
        </div>
      </div> */}
      <div className='flex justify-center items-center w-full'>
        <div className="w-[90%] bg-[#191B23]  py-2 rounded-lg my-2  flex items-center justify-center gap-2 text-gray-300 ">
          {/* Input */}
          <input
            type="text"
            placeholder="Send a message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            className="flex w-full px-2 bg-transparent text-sm placeholder-[#8F9099] focus:outline-none"
          />

          {/* Icons */}
          <div className='flex gap-2 justify-center items-center'>
            {/* <button type="button" className="hover:text-white">
        <FiPaperclip className="text-lg" />
      </button> */}
            {/* 📎 File Picker */}
            <button
              type="button"
              onClick={() => fileInputRef.current.click()}
              className="hover:text-white"
            >
              <FiPaperclip className="text-lg" />
            </button>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
            />
            <button type="button" className="hover:text-white">
              <FiSmile className="text-lg" />
            </button>
            <button
              type="button"
              onClick={handleSendMessage}
              className="hover:text-white"
            >
              <FiSend className="text-lg" />
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}