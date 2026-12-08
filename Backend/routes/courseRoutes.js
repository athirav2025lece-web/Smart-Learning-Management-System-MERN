const express = require("express");
const {
  getCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse
} = require("../controllers/courseController");

const { protect } = require("../middleware/auth");
const asyncHandler = require("../middleware/asyncHandler");

const router = express.Router();

router.use(protect);

router.route("/")
  .get(asyncHandler(getCourses))
  .post(asyncHandler(createCourse));

router.route("/:id")
  .get(asyncHandler(getCourseById))
  .patch(asyncHandler(updateCourse))
  .delete(asyncHandler(deleteCourse));

module.exports = router;