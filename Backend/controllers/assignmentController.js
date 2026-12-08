
const Assignment = require("../models/Assignment");

// Get all assignments
const getAssignments = async (req, res) => {
  const assignments = await Assignment.find({
    student: req.student._id
  }).sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: assignments.length,
    assignments
  });
};

// Get assignment by ID
const getAssignmentById = async (req, res) => {
  const assignment = await Assignment.findOne({
    _id: req.params.id,
    student: req.student._id
  });

  if (!assignment) {
    return res.status(404).json({
      success: false,
      message: "Assignment not found"
    });
  }

  res.status(200).json({
    success: true,
    assignment
  });
};

// Create assignment
const createAssignment = async (req, res) => {
  const {
    title,
    course,
    description,
    dueDate,
    status
  } = req.body || {};

  if (!title || !course || !dueDate) {
    return res.status(400).json({
      success: false,
      message: "Title, course and due date are required"
    });
  }

  const assignment = await Assignment.create({
    title,
    course,
    description,
    dueDate,
    status,
    student: req.student._id
  });

  res.status(201).json({
    success: true,
    message: "Assignment created successfully",
    assignment
  });
};

// Update assignment
const updateAssignment = async (req, res) => {
  const allowedFields = [
    "title",
    "course",
    "description",
    "dueDate",
    "status"
  ];

  const updates = {};

  for (const field of allowedFields) {
    if (req.body[field] !== undefined) {
      updates[field] = req.body[field];
    }
  }

  const assignment = await Assignment.findOneAndUpdate(
    {
      _id: req.params.id,
      student: req.student._id
    },
    { $set: updates },
    { new: true, runValidators: true }
  );

  if (!assignment) {
    return res.status(404).json({
      success: false,
      message: "Assignment not found"
    });
  }

  res.status(200).json({
    success: true,
    message: "Assignment updated successfully",
    assignment
  });
};

// Delete assignment
const deleteAssignment = async (req, res) => {
  const assignment = await Assignment.findOneAndDelete({
    _id: req.params.id,
    student: req.student._id
  });

  if (!assignment) {
    return res.status(404).json({
      success: false,
      message: "Assignment not found"
    });
  }

  res.status(200).json({
    success: true,
    message: "Assignment deleted successfully"
  });
};

module.exports = {
  getAssignments,
  getAssignmentById,
  createAssignment,
  updateAssignment,
  deleteAssignment
};
