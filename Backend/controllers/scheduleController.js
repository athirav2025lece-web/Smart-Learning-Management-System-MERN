

const Schedule = require("../models/Schedule");

// Get all schedules
const getSchedules = async (req, res) => {
  const schedules = await Schedule.find({
    student: req.student._id
  }).sort({ date: 1 });

  res.status(200).json({
    success: true,
    count: schedules.length,
    schedules
  });
};

// Get schedule by ID
const getScheduleById = async (req, res) => {
  const schedule = await Schedule.findOne({
    _id: req.params.id,
    student: req.student._id
  });

  if (!schedule) {
    return res.status(404).json({
      success: false,
      message: "Schedule not found"
    });
  }

  res.status(200).json({
    success: true,
    schedule
  });
};

// Create schedule
const createSchedule = async (req, res) => {
  const {
    title,
    subject,
    date,
    startTime,
    endTime,
    description
  } = req.body || {};

  if (!title || !subject || !date || !startTime || !endTime) {
    return res.status(400).json({
      success: false,
      message: "Please provide all required schedule details"
    });
  }

  const schedule = await Schedule.create({
    title,
    subject,
    date,
    startTime,
    endTime,
    description,
    student: req.student._id
  });

  res.status(201).json({
    success: true,
    message: "Schedule created successfully",
    schedule
  });
};

// Update schedule
const updateSchedule = async (req, res) => {
  const allowedFields = [
    "title",
    "subject",
    "date",
    "startTime",
    "endTime",
    "description"
  ];

  const updates = {};

  for (const field of allowedFields) {
    if (req.body[field] !== undefined) {
      updates[field] = req.body[field];
    }
  }

  const schedule = await Schedule.findOneAndUpdate(
    {
      _id: req.params.id,
      student: req.student._id
    },
    { $set: updates },
    { new: true, runValidators: true }
  );

  if (!schedule) {
    return res.status(404).json({
      success: false,
      message: "Schedule not found"
    });
  }

  res.status(200).json({
    success: true,
    message: "Schedule updated successfully",
    schedule
  });
};

// Delete schedule
const deleteSchedule = async (req, res) => {
  const schedule = await Schedule.findOneAndDelete({
    _id: req.params.id,
    student: req.student._id
  });

  if (!schedule) {
    return res.status(404).json({
      success: false,
      message: "Schedule not found"
    });
  }

  res.status(200).json({
    success: true,
    message: "Schedule deleted successfully"
  });
};

module.exports = {
  getSchedules,
  getScheduleById,
  createSchedule,
  updateSchedule,
  deleteSchedule
};
