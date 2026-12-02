import logger from "./utils/logger.js";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import dotenv from "dotenv";
import { initializeDatabase } from "./config/database.js";
import internshipRoutes from "./routes/internshipRoutes.js";
import applicationRoutes from "./routes/applicationRoutes.js";

dotenv.config();

const app = express();
// Structured HTTP request logging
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

// Secure HTTP response headers
app.use(helmet());

// Allow requests from React frontend

// Allow only trusted frontend origins
const allowedOrigins = (
  process.env.FRONTEND_URL || "http://localhost:5173"
)
  .split(",")
  .map(origin => origin.trim());


app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(null, false);
  }
}));


// Limit incoming JSON body size
app.use(express.json({ limit: "10kb" }));

// General API rate limiter
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    status: "error",
    message: "Too many requests. Please try again later."
  }
});

// Application submission rate limiter
const applicationLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    status: "error",
    message: "Too many application attempts. Please try again later."
  }
});

// Apply general rate limiting to API routes
app.use("/api", apiLimiter);

// Home route
app.get("/", (req, res) => {
  res.json({
    status: "success",
    message: "Internship Board REST API is running!"
  });
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "success",
    message: "API and database are working!",
    database: "Connected"
  });
});

// Internship routes
app.use("/api/internships", internshipRoutes);

// Limit application submissions
app.post("/api/applications", applicationLimiter);

// Application routes
app.use("/api/applications", applicationRoutes);

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    status: "error",
    message: "Route not found"
  });
});

// Global error handler
const allowedOrigins = [
  "http://localhost:5173",
  "https://internship-board-api.vercel.app",
  "https://internship-board-8i3hrj8w-knandhini2208s-projects.vercel.app"
];

app.use((err, req, res, next) => {
git
itt  logger.error("api_error", {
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
