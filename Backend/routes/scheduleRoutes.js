
const express = require("express");

const {
  getSchedules,
  getScheduleById,
  createSchedule,
  updateSchedule,
  deleteSchedule
} = require("../controllers/scheduleController");

const { protect } = require("../middleware/auth");
const asyncHandler = require("../middleware/asyncHandler");

const router = express.Router();

router.use(protect);

router.route("/")
  .get(asyncHandler(getSchedules))
  .post(asyncHandler(createSchedule));

router.route("/:id")
  .get(asyncHandler(getScheduleById))
  .patch(asyncHandler(updateSchedule))
  .delete(asyncHandler(deleteSchedule));

module.exports = router;
