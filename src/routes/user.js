import express from 'express';
import * as userController from '../controller/userController.js';
import authentication from '../middleware/jwt.js';


const user_routes = express.Router();
/**
 * @swagger
 * /api/user:
 *   get:
 *     summary: Get all users
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of users
 */
user_routes.get("/getMyInfo", authentication, userController.getMyInfo);

user_routes.get("/getAllUser",authentication, userController.getAllUserList)

user_routes.post("/login",userController.login);

user_routes.post("/register",userController.register);



user_routes.post("/logout", (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });

    console.log("🟢 Cookie cleared successfully");
    return res.status(200).json({ success: true, message: "Logged out successfully" });
  } catch (err) {
    console.error("🔴 Logout error:", err);
    return res.status(500).json({ success: false, message: "Logout failed" });
  }
});



user_routes.get('/checkLogin',authentication,userController.checkLogin)

user_routes.get('/check',userController.check_availability)

export default user_routes;