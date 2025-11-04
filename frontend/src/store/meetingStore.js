import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useMeetingStore = create(
  persist(
    (set, get) => ({
      // Meeting metadata
      meeting: null, // {id, code, title, description, host, participants, etc.}
      setMeeting: (meeting) => set({ meeting }),
      clearMeeting: () => set({ meeting: null }),

      // ✅ Preview state
      name: null ,
      micOn: true,
      camOn: true,

      setName: (name) => set({ name }),
      toggleMic: () => set((state) => ({ micOn: !state.micOn })),
      toggleCam: () => set((state) => ({ camOn: !state.camOn })),

      // ✅ Room state
      participants: [],
      setParticipants: (participants) => set({ participants }),

      chatMessages: [],
      addChatMessage: (msg) =>
        set((state) => ({ chatMessages: [...state.chatMessages, msg] })),
      clearChat: () => set({ chatMessages: [] }),

      screenSharing: false,
      setScreenSharing: (val) => set({ screenSharing: val }),

      raisedHands: {}, // { participantId: true/false }
      toggleHandRaise: (id) =>
        set((state) => ({
          raisedHands: {
            ...state.raisedHands,
            [id]: !state.raisedHands[id],
          },
        })),
      clearRaisedHands: () => set({ raisedHands: {} }),
    }),
    {
      name: "meeting-store", // key in storage
      partialize: (state) => ({
        // ✅ Only persist preview-related state across refreshes
        name: state.name,
        micOn: state.micOn,
        camOn: state.camOn,
      }),
    }
  )
);
