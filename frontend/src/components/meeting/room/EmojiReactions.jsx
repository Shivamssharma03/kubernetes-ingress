import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const emojis = ["💖", "👍", "🎉", "👏", "😂", "😮", "😢", "😡", "👎"];

export default function EmojiReactions({ room }) {
  const [showPicker, setShowPicker] = useState(false);
  const [floatingEmojis, setFloatingEmojis] = useState([]);

  // Listen for emoji events from others
  useEffect(() => {
    if (!room) return;

    const handleEmoji = (data) => {
      const { emoji } = JSON.parse(data.payload);
      addFloatingEmoji(emoji);
    };

    room.on("data", handleEmoji);

    return () => {
      room.off("data", handleEmoji);
    };
  }, [room]);

  const sendEmoji = (emoji) => {
    // Show locally
    addFloatingEmoji(emoji);

    // Send to others via data channel
    if (room) {
      room.localParticipant.publishData(
        JSON.stringify({ emoji }),
        { reliable: false } // low-latency
      );
    }

    setShowPicker(false);
  };

  const addFloatingEmoji = (emoji) => {
    const id = Date.now();
    setFloatingEmojis((prev) => [...prev, { id, emoji }]);
    setTimeout(() => {
      setFloatingEmojis((prev) => prev.filter((e) => e.id !== id));
    }, 6000);
  };

  return (
    <div className="relative flex justify-center items-center">
      {/* Button to toggle picker */}
      <button
        className="p-[6px] border rounded-lg "
        onClick={() => setShowPicker((prev) => !prev)}
      >
        <Image src="/controls/emoji.png" alt="Emoji" width={30} height={30} />
      </button>

      {/* Emoji Picker */}
      {showPicker && (
        <div className="absolute bottom-12 bg-gray-900 p-2 rounded-lg flex gap-2 shadow-lg">
          {emojis.map((e) => (
            <button
              key={e}
              onClick={() => sendEmoji(e)}
              className="text-2xl hover:scale-125 transition-transform"
            >
              {e}
            </button>
          ))}
        </div>
      )}

      {/* Floating emojis animation */}
      <div className="absolute inset-0 pointer-events-none">
        <AnimatePresence>
          {floatingEmojis.map(({ id, emoji }) => (
            <motion.div
              key={id}
              initial={{ y: 0, opacity: 1 }}
              animate={{ y: -500, opacity: 0 }}
              exit={{ opacity: 0 ,   transition: { duration: 0.5 }}}
              transition={{ duration: 1.8   , ease: "easeOut" }}
              className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-4xl"
            >
              {emoji}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
