import User from "../model/user_model.js";

export const createDefaultAdmin = async () => {
  try {
    // Check if any user exists
    const userCount = await User.countDocuments();
    if (userCount > 0) {
      console.log("Users already exist, skipping default admin creation.");
      return;
    }

    // Default admin values
    const defaultAdmin = {
      username: "admin",
      email: "admin@example.com",
      password: "admin123", // stored in plaintext
      role: "admin",
    };

    // Create user
    const adminUser = await User.create(defaultAdmin);
    console.log("Default admin created:", adminUser);
  } catch (err) {
    console.error("Error creating default admin:", err);
  }
};