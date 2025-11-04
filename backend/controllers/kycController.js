import cloudinary from "../utils/cloudinary.js";
import multer from "multer";
import { promisify } from "util";
import User from "../models/User.js";
import Kyc from "../models/ Kyc.js";

const uploadToCloudinary = promisify(cloudinary.uploader.upload);

// Multer setup
const upload = multer({ storage: multer.memoryStorage() }).fields([
  { name: "instituteLogo", maxCount: 1 },
  { name: "profilePhoto", maxCount: 1 },
]);

export const uploadKyc = async (req, res) => {
  try {
    await new Promise((resolve, reject) => upload(req, res, (err) => (err ? reject(err) : resolve())));

    const { userId, instituteName, role, contactPersonEmail } = req.body;
    if (!userId || !instituteName || !role || !contactPersonEmail) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const logoFile = req.files["instituteLogo"]?.[0];
    const photoFile = req.files["profilePhoto"]?.[0];

    const logoUrl = (await uploadToCloudinary(`data:${logoFile.mimetype};base64,${logoFile.buffer.toString("base64")}`, { folder: "logos" })).secure_url;
    const photoUrl = (await uploadToCloudinary(`data:${photoFile.mimetype};base64,${photoFile.buffer.toString("base64")}`, { folder: "profiles" })).secure_url;

    const kycDoc = new Kyc({ userId, instituteName, role, instituteLogoUrl: logoUrl });
    await kycDoc.save();

    await User.findByIdAndUpdate(userId, { profilePhotoUrl: photoUrl, kycStatus: "pending", role, kycRef: kycDoc._id });

    res.json({ success: true, message: "KYC submitted", kycDoc });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
