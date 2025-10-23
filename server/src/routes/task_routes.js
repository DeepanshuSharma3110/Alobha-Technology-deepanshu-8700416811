import express from "express";
import { assignTask, getTasks, getTaskById, getTasksByUser, getMyTasks } from "../controller/taskController.js";
import authentication from "../middleware/jwt.js"; // make sure you have JWT auth
const router = express.Router();

// Auth middleware to attach req.user
router.use(authentication);

// Assign a task (admin only)
router.post("/", assignTask);


router.get('/my',authentication,getMyTasks)


// Get tasks by specific user (admin only or for own tasks)
router.get("/user/:userId", getTasksByUser);


// Get single task by ID
router.get("/singletask/:id", getTaskById);

// Get tasks (admin can filter, employee sees own)
router.get("/", getTasks);
export default router;
