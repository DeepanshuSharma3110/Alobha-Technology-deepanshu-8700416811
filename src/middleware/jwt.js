import jwt from "jsonwebtoken";

const authentication = (req, res, next) => {
  try {
    const token = req.cookies?.token; // read token from cookies

    if (!token) {
      console.warn("⚠️ Unauthorized access attempt: No token provided");
      return res
        .status(401)
        .json({ success: false, message: "Authentication token missing" });
    }

    // verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

    // attach decoded user info to request
    req.user = decoded;

    next(); // pass control to next handler
  } catch (err) {
    console.error(`❌ JWT Authentication failed: ${err.message}`);
    return res
      .status(401)
      .json({ success: false, message: "Invalid or expired token" });
  }
};

export default authentication;

export const generateToken = (id) => {
  try {
    const token = jwt.sign(
      { _id: id }, // payload
      process.env.JWT_SECRET_KEY, // secret
      { expiresIn: "7d" } // token validity (7 days)
    );

    logger.info(`✅ Token generated for user ID: ${id}`);
    return token;
  } catch (error) {
    logger.error(`❌ Error generating token: ${error.message}`);
    throw new Error("Token generation failed");
  }
};
