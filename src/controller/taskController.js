import Task from "../model/task.js";
import User from "../model/user_model.js";

// Admin: create/assign task
export const assignTask = async (req, res) => {
  try {
    console.log("yhis is called");
    
    const { title, description, priority, dueDate, assignedTo } = req.body;
    console.log(title,"title", description,"description", priority,"priority", dueDate,"dueDate", assignedTo,"assign to");
    
    // Check if employee exists
    const employee = await User.findById(assignedTo);
    if (!employee) return res.status(404).json({ success: false, message: "Employee not found" });

    const task = await Task.create({
      title,
      description,
      priority,
      dueDate,
      assignedTo,
      createdBy: req.user._id,
    });

    res.status(201).json({ success: true, task });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to assign task", error: err.message });
  }
};

// Get all tasks (Admin can see all, employee sees own)
export const getTasks = async (req, res) => {
  try {
    const { status, assignedTo, fromDate, toDate } = req.query;
    const filter = {};

    // If employee, filter tasks assigned to them
    if (req.user.role === "employee") {
      filter.assignedTo = req.user._id;
    } else {
      if (assignedTo) filter.assignedTo = assignedTo;
    }

    if (status) filter.status = status;
    if (fromDate || toDate) filter.dueDate = {};
    if (fromDate) filter.dueDate.$gte = new Date(fromDate);
    if (toDate) filter.dueDate.$lte = new Date(toDate);

    const tasks = await Task.find(filter)
      .populate("assignedTo", "username email role")
      .populate("createdBy", "username email role")
      .sort({ dueDate: 1 });

    res.json({ success: true, tasks });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to fetch tasks", error: err.message });
  }
};

// Get single task by id (for employees/admin)
export const getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id)
      .populate("assignedTo", "username email role")
      .populate("createdBy", "username email role");

    if (!task) return res.status(404).json({ success: false, message: "Task not found" });

    // Employee can only access own tasks
    if (req.user.role === "employee" && task.assignedTo._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: "Access denied" });
    }

    res.json({ success: true, task });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to fetch task", error: err.message });
  }
};



// Get tasks by specific user
export const getTasksByUser = async (req, res) => {
  try {
    const userId = req.params.userId;

    // Employee can only fetch their own tasks
    if (req.user.role === "employee" && req.user._id.toString() !== userId) {
      return res.status(403).json({ success: false, message: "Access denied" });
    }

    const tasks = await Task.find({ assignedTo: userId })
      .populate("assignedTo", "username email role")
      .populate("createdBy", "username email role")
      .sort({ dueDate: 1 });

    res.json({ success: true, tasks });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to fetch tasks", error: err.message });
  }
};
export const getMyTasks = async (req, res) => {
  console.log("🟢 [getMyTasks] Route hit",req.query);

  try {
    // Extract userId from body if provided
    const targetUserId = req.query?.userId || req.user?._id;

    if (!targetUserId) {
      console.error("❌ No user ID found (neither in body nor in auth)");
      return res.status(400).json({ success: false, message: "User ID not found" });
    }

    console.log(`🔍 Fetching tasks assigned to user: ${targetUserId}`);

    // Fetch tasks from DB
    const tasks = await Task.find({ assignedTo: targetUserId }).populate("assignedTo", "username email");

    console.log(`📦 Found ${tasks.length} tasks for user ${targetUserId}`);
    console.table(
      tasks.map((t) => ({
        id: t._id.toString(),
        title: t.title,
        status: t.status,
        dueDate: t.dueDate,
      }))
    );

    if (!tasks.length) {
      console.warn(`⚠️ No tasks found for user ${targetUserId}`);
      return res.status(404).json({ success: false, message: "No tasks found" });
    }

    console.log("✅ Returning tasks successfully");
    return res.status(200).json({ success: true, tasks });
  } catch (err) {
    console.error("💥 [getMyTasks] Error fetching tasks:", err);
    return res.status(500).json({
      success: false,
      message: "Failed to get tasks",
      error: err.message,
    });
  }
};
