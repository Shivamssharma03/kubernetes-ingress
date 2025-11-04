// backend/controllers/meetingController.js
import { AccessToken } from "livekit-server-sdk";
import Meeting from "../models/Meeting.js";

export const createMeeting = async (req, res) => {
  try {
    const { title, description, date } = req.body;
    console.log("req.user in createMeeting:", req.user);

    function randomLetters(len) {
      const chars = "abcdefghijklmnopqrstuvwxyz";
      let result = "";
      for (let i = 0; i < len; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      return result;
    }

    function generateRoomCode() {
      return `${randomLetters(3)}-${randomLetters(4)}-${randomLetters(3)}`;
    }


    const roomCode = generateRoomCode();


    const meeting = await Meeting.create({
      title,
      description,
      date,
      roomCode,
      createdBy: req.user._id,
    });

    res.status(201).json({ success: true, meeting });
  } catch (err) {
    console.error("Error creating meeting:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const generateToken = async (req, res) => {
  try {
    const { room, name } = req.body;
    if (!room || !name) {
      return res.status(400).json({ error: "Missing room or name" });
    }

     // Find the meeting by room code
    const meeting = await Meeting.findOne({ roomCode: room });
    if (!meeting) {
      return res.status(404).json({ error: "Meeting not found" });
    }

    // Check if the current user is the creator/host of the meeting
    const isHost = meeting.createdBy.toString() === req.user._id.toString();

    const apiKey = process.env.LIVEKIT_API_KEY;
    const apiSecret = process.env.LIVEKIT_API_SECRET;

    const at = new AccessToken(apiKey, apiSecret, { identity: req.user._id.toString() });
    at.addGrant({ roomJoin: true, room, canPublish: true, canSubscribe: true });

    const token = await at.toJwt();
  
    res.json({ token, isHost });
  } catch (err) {
    console.error("Error generating token:", err);
    res.status(500).json({ error: "Failed to generate token" });
  }
};
