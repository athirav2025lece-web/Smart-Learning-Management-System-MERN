
const express = require("express");
const cors = require("cors");
const path = require("path");

// Load environment variables
require("dotenv").config({
  path: path.join(__dirname, ".env")
});

// Database connection
const connectDB = require("./config/db");

// Import routes
const studentRoutes = require("./routes/studentRoutes");
const courseRoutes = require("./routes/courseRoutes");
const assignmentRoutes = require("./routes/assignmentRoutes");
const scheduleRoutes = require("./routes/scheduleRoutes");
const progressRoutes = require("./routes/progressRoutes");

// Import error handlers
const {
  notFound,
  errorHandler
} = require("./middleware/errorHandler");

const app = express();

// ===============================
// MIDDLEWARE
// ===============================

// Enable CORS
app.use(cors());

// IMPORTANT: Read JSON request body
app.use(express.json());

// Read URL encoded data
app.use(express.urlencoded({ extended: true }));

// Static uploads folder
app.use(
  "/uploads",
  express.static(path.join(__dirname, "uploads"))
);

// ===============================
// ROOT API
// ===============================

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to Smart Learning Management System API"
  });
});

// ===============================
// HEALTH CHECK
// ===============================

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Smart Learning Backend is running"
  });
});

// ===============================
// API ROUTES
// ===============================

app.use("/api/students", studentRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/assignments", assignmentRoutes);
app.use("/api/schedules", scheduleRoutes);
app.use("/api/progress", progressRoutes);

// ===============================
// ERROR HANDLING
// ===============================

app.use(notFound);
app.use(errorHandler);

// ===============================
// START SERVER
// ===============================

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    console.log("MongoDB URL loaded:", !!process.env.MONGO_URI);

    await connectDB();

    app.listen(PORT, () => {
      console.log(
        `SmartLearning server running on port ${PORT}`
      );
    });

  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
