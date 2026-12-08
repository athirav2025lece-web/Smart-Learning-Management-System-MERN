
const express = require("express");

const {
  getProgress,
  getProgressById,
  createProgress,
  updateProgress,
  deleteProgress
} = require("../controllers/progressController");

const { protect } = require("../middleware/auth");
const asyncHandler = require("../middleware/asyncHandler");

const router = express.Router();

router.use(protect);

router.route("/")
  .get(asyncHandler(getProgress))
  .post(asyncHandler(createProgress));

router.route("/:id")
  .get(asyncHandler(getProgressById))
  .patch(asyncHandler(updateProgress))
  .delete(asyncHandler(deleteProgress));

module.exports = router;
