
const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      default: ""
    },

    instructor: {
      type: String,
      required: true
    },

    category: {
      type: String,
      default: "General"
    },

    duration: {
      type: String,
      default: "4 weeks"
    },

    progress: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },

    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Course", courseSchema);
