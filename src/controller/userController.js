import { generateToken } from "../middleware/jwt.js";
import User from "../model/user_model.js";

export const register = async (req, res) => {
  const { username, email, password } = req.body;
  const newUser = new User({
    username,
    email,
    password,
  });
  const result = await newUser.save();

  if (!result)
    return res.status(500).json({ message: "Error registering user" });

  console.log(result);
  
  //create a token and login
  const token = generateToken(result._id);

  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  });

  return res
    .status(201)
    .json({ message: "User registered successfully", userId: result._id });
};

export const check_availability = async (req, res) => {
  try {
    console.log("the controller is called ");

    const { field, value } = req.query;

    if (!field || !value) {
      return res.status(400).json({ message: "Field and value are required" });
    }

    // Dynamically check field (either username or email)
    const query = {};
    query[field] = value;

    const user = await User.findOne(query);

    // If user exists => not available
    if (user) {
      return res.json({ available: false, message: `${field} not available` });
    } else {
      return res.json({ available: true, message: `${field} available` });
    }
  } catch (error) {
    console.error("❌ Error checking availability:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const checkLogin =async (req, res) => {
   res.json({ valid: true });
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 🔹 await the query
    const user = await User.findOne({ email, password }).select("-password");

    if (!user) {
      return res.status(400).json({ status: false, message: "Invalid credentials" });
    }

    const token = generateToken(user._id);

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    return res.status(200).json({ message: "Login successful", user });
  } catch (err) {
    console.error("❌ Login error:", err);
    return res.status(500).json({ status: false, message: "Server error" });
  }
};

export const getMyInfo = async(req,res)=>{    
    let _id = req.user._id
    const user =await User.findById(_id).select("-password")    
   res.json({user});
}

export const getAllUserList = async(req,res)=>{
    const user = await User.find({role:"employee"}).select("-password")
    return res.status(200).json({status:true, data:user})
}
