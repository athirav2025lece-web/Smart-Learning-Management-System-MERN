
const Course = require("../models/Course");

// =====================================
// 1. GET ALL COURSES
// GET /api/courses
// =====================================

const getCourses = async (req, res) => {
  const courses = await Course.find({
    student: req.student._id
  }).sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: courses.length,
    courses
  });
};

// =====================================
// 2. GET COURSE BY ID
// GET /api/courses/:id
// =====================================

const getCourseById = async (req, res) => {
  const course = await Course.findOne({
    _id: req.params.id,
    student: req.student._id
  });

  if (!course) {
    return res.status(404).json({
      success: false,
      message: "Course not found"
    });
  }

  res.status(200).json({
    success: true,
    course
  });
};

// =====================================
// 3. CREATE COURSE
// POST /api/courses
// =====================================

const createCourse = async (req, res) => {
  const {
    title,
    description,
    instructor,
    category,
    duration,
    progress
  } = req.body || {};

  if (!title || !instructor) {
    return res.status(400).json({
      success: false,
      message: "Course title and instructor are required"
    });
  }

  const course = await Course.create({
    title,
    description,
    instructor,
    category,
    duration,
    progress,
    student: req.student._id
  });

  res.status(201).json({
    success: true,
    message: "Course created successfully",
    course
  });
};

// =====================================
// 4. UPDATE COURSE
// PATCH /api/courses/:id
// =====================================

const updateCourse = async (req, res) => {
  const allowedFields = [
    "title",
    "description",
    "instructor",
    "category",
    "duration",
    "progress"
  ];

  const updates = {};

  for (const field of allowedFields) {
    if (req.body[field] !== undefined) {
      updates[field] = req.body[field];
    }
  }

  const course = await Course.findOneAndUpdate(
    {
      _id: req.params.id,
      student: req.student._id
    },
    { $set: updates },
    {
      new: true,
      runValidators: true
    }
  );

  if (!course) {
    return res.status(404).json({
      success: false,
      message: "Course not found"
    });
  }

  res.status(200).json({
    success: true,
    message: "Course updated successfully",
    course
  });
};

// =====================================
// 5. DELETE COURSE
// DELETE /api/courses/:id
// =====================================

const deleteCourse = async (req, res) => {
  const course = await Course.findOneAndDelete({
    _id: req.params.id,
    student: req.student._id
  });

  if (!course) {
    return res.status(404).json({
      success: false,
      message: "Course not found"
    });
  }

  res.status(200).json({
    success: true,
    message: "Course deleted successfully"
  });
};

module.exports = {
  getCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse
};
