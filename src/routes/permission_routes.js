import express from "express";
import authentication from "../middleware/jwt.js";
import { getUserPermission, updateUserPermission } from "../controller/permission.js";


const router = express.Router();

router.use(authentication);

// Get user's permission
router.get("/:userId", getUserPermission);

// Add or update user's permission
router.put("/:userId", updateUserPermission);

export default router;
