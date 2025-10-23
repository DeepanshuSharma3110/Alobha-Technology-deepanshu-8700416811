import app from "./index.js";
import dbConnect from "./src/config/dbConnect.js";

const PORT = process.env.PORT;

app.listen(PORT, async () => {
  logger.info("Server started successfully");
  dbConnect()
    .then(() => {
      logger.info("Database connected successfully");
    })
    .catch((error) => {
      logger.error("Database connection failed", error);
    });
});
