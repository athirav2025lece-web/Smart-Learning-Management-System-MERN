
const Progress = require("../models/Progress");
const Course = require("../models/Course");

// Get all progress records
const getProgress = async (req, res) => {
  const progress = await Progress.find({
    student: req.student._id
  })
    .populate("course", "title instructor")
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: progress.length,
    progress
  });
};

// Get progress by ID
const getProgressById = async (req, res) => {
  const progress = await Progress.findOne({
    _id: req.params.id,
    student: req.student._id
  }).populate("course", "title instructor");

  if (!progress) {
    return res.status(404).json({
      success: false,
      message: "Progress record not found"
    });
  }

  res.status(200).json({
    success: true,
    progress
  });
};

// Create progress
const createProgress = async (req, res) => {
  const { course, completedLessons, totalLessons } = req.body || {};

  if (!course || completedLessons === undefined || totalLessons === undefined) {
    return res.status(400).json({
      success: false,
      message: "Course, completed lessons and total lessons are required"
    });
  }

  if (
    !Number.isInteger(Number(completedLessons)) ||
    !Number.isInteger(Number(totalLessons)) ||
    Number(completedLessons) < 0 ||
    Number(totalLessons) < 0 ||
    Number(completedLessons) > Number(totalLessons)
  ) {
    return res.status(400).json({
      success: false,
      message: "Please provide valid lesson counts"
    });
  }

  const studentCourse = await Course.findOne({
    _id: course,
    student: req.student._id
  });

  if (!studentCourse) {
    return res.status(404).json({
      success: false,
      message: "Course not found"
    });
  }

  const percentage = Number(totalLessons) === 0
    ? 0
    : Math.round((Number(completedLessons) / Number(totalLessons)) * 100);

  const progress = await Progress.create({
    course,
    completedLessons,
    totalLessons,
    percentage,
    student: req.student._id
  });

  await Course.findByIdAndUpdate(course, { progress: percentage });

  res.status(201).json({
    success: true,
    message: "Progress created successfully",
    progress
  });
};

// Update progress
const updateProgress = async (req, res) => {
  const allowedFields = ["completedLessons", "totalLessons"];
  const updates = {};

  for (const field of allowedFields) {
    if (req.body[field] !== undefined) {
      updates[field] = Number(req.body[field]);
    }
  }

  const progress = await Progress.findOne({
    _id: req.params.id,
    student: req.student._id
  });

  if (!progress) {
    return res.status(404).json({
      success: false,
      message: "Progress record not found"
    });
  }

  const completed = updates.completedLessons ?? progress.completedLessons;
  const total = updates.totalLessons ?? progress.totalLessons;

  if (
    !Number.isInteger(completed) ||
    !Number.isInteger(total) ||
    completed < 0 ||
    total < 0 ||
    completed > total
  ) {
    return res.status(400).json({
      success: false,
      message: "Please provide valid lesson counts"
    });
  }

  progress.completedLessons = completed;
  progress.totalLessons = total;
  progress.percentage = total === 0
    ? 0
    : Math.round((completed / total) * 100);

  await progress.save();

  await Course.findOneAndUpdate(
    { _id: progress.course, student: req.student._id },
    { progress: progress.percentage }
  );

  res.status(200).json({
    success: true,
    message: "Progress updated successfully",
    progress
  });
};

// Delete progress
const deleteProgress = async (req, res) => {
  const progress = await Progress.findOneAndDelete({
    _id: req.params.id,
    student: req.student._id
  });

  if (!progress) {
    return res.status(404).json({
      success: false,
      message: "Progress record not found"
    });
  }

  res.status(200).json({
    success: true,
    message: "Progress deleted successfully"
  });
};

module.exports = {
  getProgress,
  getProgressById,
  createProgress,
  updateProgress,
  deleteProgress
};
