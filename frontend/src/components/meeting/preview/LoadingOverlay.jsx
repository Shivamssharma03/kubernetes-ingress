export default function LoadingOverlay() {
  return (
    <>
    
    <div className="absolute inset-0 flex flex-col gap-2 items-center justify-center bg-black bg-opacity-60 text-white text-xl">
      <div className="w-16 h-16 border-4 border-white border-t-blue-500 rounded-full animate-spin"></div>
      <p>Starting Meeting...</p>
    </div>
    </>
    
  );
}
