import express from "express";
import { approveKyc, getPendingUsers, createSubAccount, deleteSubAccount, getSubAccounts } from "../controllers/adminController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

router.patch("/approve-kyc", authMiddleware, roleMiddleware(["superadmin", "admin"]), approveKyc);
router.get("/pending-users", authMiddleware, roleMiddleware(["superadmin"]), getPendingUsers);

router.post("/sub-accounts", authMiddleware, roleMiddleware(["superadmin"]), createSubAccount);
router.delete("/sub-accounts", authMiddleware, roleMiddleware(["superadmin"]), deleteSubAccount);
router.get("/sub-accounts", authMiddleware, roleMiddleware(["superadmin"]), getSubAccounts);

export default router;
