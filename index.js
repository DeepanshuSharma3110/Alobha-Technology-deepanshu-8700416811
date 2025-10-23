import express from "express";
import dotenv from "dotenv";
import helmet from "helmet";
import morgan from "morgan";
import compression from "compression";
import cors from "cors";
import cookieParser from "cookie-parser";

import logger from "./src/config/logger.js";
import { errorHandler } from "./src/middleware/errorHandler.js";
import apiLimiter from "./src/middleware/rateLimiter.js";
import api_route from "./src/routes/index.js";
import swaggerMiddleware from "./src/config/swagger_config.js";

global.logger = logger;

dotenv.config();

const app = express();

//Middlewares
app.use(helmet()); // ✅ Security headers
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json({ limit: "10mb" })); // ✅ Parse JSON
app.use(express.urlencoded({ extended: true, limit: "10mb" })); // ✅ Parse URL-encoded data
app.use(compression()); // ✅ Gzip compression
app.use(morgan("combined")); // ✅ Logging (use "dev" for local dev)
app.use(cookieParser());
swaggerMiddleware(app);
app.use(apiLimiter);

app.use("/api", api_route);

// 💬 Basic test route
app.get("/", (req, res) => {
  res.status(200).json({ message: "Server is running 🚀" });
});

// Global error middleware at the end
app.use(errorHandler);




export default app;
