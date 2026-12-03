
import logger from "./utils/logger.js";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import dotenv from "dotenv";
import {
  initializeDatabase,
  checkDatabase
} from "./config/database.js";
import internshipRoutes from "./routes/internshipRoutes.js";
import applicationRoutes from "./routes/applicationRoutes.js";

dotenv.config();

const app = express();

app.use((req, res, next) => {
  const startTime = Date.now();

  res.on("finish", () => {
    logger.info("http_request", {
      method: req.method,
      path: req.path,
      status: res.statusCode,
      durationMs: Date.now() - startTime
    });
  });

  next();
});

app.use(helmet());

// CORS configuration
const allowedOrigins = [
  "http://localhost:5173",
  "https://internship-board-1krvbibv0-knandhini2208s-projects.vercel.app",
  ...(process.env.FRONTEND_URL || "")
    .split(",")
    .map(url => url.trim().replace(/\/$/, ""))
    .filter(Boolean)
];

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error("Not allowed by CORS"));
  }
}));

app.use(express.json({ limit: "10kb" }));

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-8",
  legacyHeaders: false
});

const applicationLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false
});

app.use("/api", apiLimiter);

app.get("/", (req, res) => {
  res.json({
    status: "success",
    message: "Internship Board REST API is running!"
  });
});


app.get("/api/health", async (req, res) => {
  try {
    await checkDatabase();

    res.status(200).json({
      status: "success",
      message: "API and database are working!",
      database: "Connected"
    });
  } catch (error) {
    logger.error("database_health_check_failed", {
      errorCode: error.code || "DB_UNAVAILABLE"
    });

    res.status(503).json({
      status: "error",
      message: "Database connection unavailable",
      database: "Disconnected"
    });
  }
});


app.use("/api/internships", internshipRoutes);

app.use("/api/applications", applicationLimiter);
app.use("/api/applications", applicationRoutes);

app.use((req, res) => {
  res.status(404).json({
    status: "error",
    message: "Route not found"
  });
});

app.use((err, req, res, next) => {
  logger.error("api_error", {
    errorCode: err.code || "UNKNOWN_ERROR",
    method: req.method,
    path: req.path
  });

  res.status(500).json({
    status: "error",
    message: "Internal server error"
  });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await initializeDatabase();

    app.listen(PORT, () => {
      logger.info("server_started", { port: PORT });
    });
  } catch (error) {
    logger.error("server_start_failed", {
      error: error.message
    });
    process.exit(1);
  }
};

startServer();
