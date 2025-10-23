import Permission from "../model/permission.js";
import User from "../model/user_model.js";


// ✅ Get permissions of a specific user
export const getUserPermission = async (req, res) => {
  try {
    const { userId } = req.params;
    console.log("🔍 Fetching permission for user:", userId);

    const user = await User.findById(userId).populate("permission");
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    return res.status(200).json({
      success: true,
      permission: user.permission || null,
    });
  } catch (err) {
    console.error("❌ Error fetching permission:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// ✅ Add or Update permission
export const updateUserPermission = async (req, res) => {
  try {
    const { userId } = req.params;
    const { permissions } = req.body;

    console.log("📝 Updating permissions for:", userId, permissions);

    let user = await User.findById(userId);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    let permissionDoc;

    if (user.permission) {
      // Update existing permission
      permissionDoc = await Permission.findByIdAndUpdate(
        user.permission,
        { permission: permissions },
        { new: true }
      );
    } else {
      // Create new permission
      permissionDoc = await Permission.create({
        name: `${user.username}_permission`,
        permission: permissions,
      });

      user.permission = permissionDoc._id;
      await user.save();
    }

    return res.status(200).json({
      success: true,
      message: "Permission updated successfully",
      permission: permissionDoc,
    });
  } catch (err) {
    console.error("❌ Error updating permission:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
