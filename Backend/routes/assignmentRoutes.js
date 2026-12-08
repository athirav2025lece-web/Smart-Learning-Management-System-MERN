
const express = require("express");

const {
  getAssignments,
  getAssignmentById,
  createAssignment,
  updateAssignment,
  deleteAssignment
} = require("../controllers/assignmentController");

const { protect } = require("../middleware/auth");
const asyncHandler = require("../middleware/asyncHandler");

const router = express.Router();

router.use(protect);

router.route("/")
  .get(asyncHandler(getAssignments))
  .post(asyncHandler(createAssignment));

router.route("/:id")
  .get(asyncHandler(getAssignmentById))
  .patch(asyncHandler(updateAssignment))
  .delete(asyncHandler(deleteAssignment));

module.exports = router;
