
const express = require("express");

const { protect } = require("../middleware/auth");
const asyncHandler = require("../middleware/asyncHandler");

const {
  signup,
  login,
  getMe,
  updateMe,
  deleteMe
} = require("../controllers/studentController");

const router = express.Router();

// Student signup
router.post("/signup", asyncHandler(signup));

// Student login
router.post("/login", asyncHandler(login));

// Get logged-in student
router.get("/me", protect, asyncHandler(getMe));

// Update student profile
router.patch("/me", protect, asyncHandler(updateMe));

// Delete student account
router.delete("/me", protect, asyncHandler(deleteMe));

module.exports = router;
