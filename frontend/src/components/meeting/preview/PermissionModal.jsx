export default function PermissionModal({ onRetry, onDismiss }) {
  return (
    <div className="fixed inset-0 flex items-center justify-center  z-50">
      <div className="bg-[#191B23] p-6 rounded-xl text-white w-[25%] ">
        <h2 className="text-lg  mb-2">Allow to use your microphone and camera</h2>
        <p className="text-sm mb-4 text-[#C5C6D0]">
          Access to Microphone and Camera is required. Enable permissions by clicking “Allow” in the browser popup.
        </p>
        <div className="flex justify-end gap-4">
          <button
            onClick={onDismiss}
            className="px-4 py-1 border border-[#444954] font-semibold rounded hover:bg-gray-500"
          >
            Dismiss
          </button>
          <button
            onClick={onRetry}
            className="px-4 py-1 bg-[#2572ED]  font-semibold  text-[#EFF0FA] rounded hover:bg-blue-500"
          >
            Retry
          </button>
        </div>
      </div>
    </div>
  );
}
