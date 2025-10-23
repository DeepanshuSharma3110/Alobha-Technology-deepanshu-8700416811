import bcrypt from "bcrypt";

/**
 * Hash a plain text password
 * @param {string} password - The plain password to hash
 * @param {number} saltRounds - Number of salt rounds (default 10)
 * @returns {Promise<string>} Hashed password
 */
export const hashPassword = async (password, saltRounds = 10) => {
  try {
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    logger.info("✅ Password hashed successfully");
    return hashedPassword;
  } catch (error) {
    logger.error(`❌ Error hashing password: ${error.message}`);
    throw new Error("Password hashing failed");
  }
};

/**
 * Compare plain password with hashed password
 * @param {string} plainPassword - Password from user input
 * @param {string} hashedPassword - Hashed password from DB
 * @returns {Promise<boolean>} true if matched, false otherwise
 */
export const comparePassword = async (plainPassword, hashedPassword) => {
  try {
    const isMatch = await bcrypt.compare(plainPassword, hashedPassword);
    return isMatch;
  } catch (error) {
    logger.error(`❌ Error comparing password: ${error.message}`);
    throw new Error("Password verification failed");
  }
};
