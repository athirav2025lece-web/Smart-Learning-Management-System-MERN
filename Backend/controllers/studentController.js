
const Student = require("../models/Student");
const generateToken = require("../utils/generateToken");

// =====================================
// 1. STUDENT SIGNUP
// POST /api/students/signup
// =====================================

const signup = async (req, res) => {
  const { name, email, password } = req.body || {};

  if (!name || !email || !password) {
    return res.status(400).json({
      success: false,
      message: "Name, email and password are required"
    });
  }

  if (typeof password !== "string" || password.length < 6) {
    return res.status(400).json({
      success: false,
      message: "Password must contain at least 6 characters"
    });
  }

  const normalizedEmail = email.trim().toLowerCase();

  const existingStudent = await Student.findOne({
    email: normalizedEmail
  });

  if (existingStudent) {
    return res.status(409).json({
      success: false,
      message: "Email already registered"
    });
  }

  const student = await Student.create({
    name: name.trim(),
    email: normalizedEmail,
    password
  });

  const token = generateToken(student);

  res.status(201).json({
    success: true,
    message: "Signup successful",
    token,
    student: {
      id: student._id,
      name: student.name,
      email: student.email
    }
  });
};


// =====================================
// 2. STUDENT LOGIN
// POST /api/students/login
// =====================================

const login = async (req, res) => {
  const { email, password } = req.body || {};

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and password are required"
    });
  }

  const student = await Student.findOne({
    email: email.trim().toLowerCase()
  }).select("+password");

  if (!student) {
    return res.status(401).json({
      success: false,
      message: "Invalid email or password"
    });
  }

  const isMatch = await student.comparePassword(password);

  if (!isMatch) {
    return res.status(401).json({
      success: false,
      message: "Invalid email or password"
    });
  }

  // Student is declared above, so token generation works here.
  const token = generateToken(student);

  res.status(200).json({
    success: true,
    message: "Login successful",
    token,
    student: {
      id: student._id,
      name: student.name,
      email: student.email
    }
  });
};


// =====================================
// 3. GET STUDENT PROFILE
// GET /api/students/me
// =====================================

const getMe = async (req, res) => {
  res.status(200).json({
    success: true,
    student: {
      id: req.student._id,
      name: req.student.name,
      email: req.student.email
    }
  });
};


// =====================================
// 4. UPDATE STUDENT PROFILE
// PATCH /api/students/me
// =====================================

const updateMe = async (req, res) => {
  const { name, email, password } = req.body || {};

  const student = await Student.findById(req.student._id);

  if (!student) {
    return res.status(404).json({
      success: false,
      message: "Student not found"
    });
  }

  if (name !== undefined) {
    if (typeof name !== "string" || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Invalid student name"
      });
    }

    student.name = name.trim();
  }

  if (email !== undefined) {
    if (typeof email !== "string" || !email.trim()) {
      return res.status(400).json({
        success: false,
        message: "Invalid email"
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingStudent = await Student.findOne({
      email: normalizedEmail,
      _id: { $ne: student._id }
    });

    if (existingStudent) {
      return res.status(409).json({
        success: false,
        message: "Email already in use"
      });
    }

    student.email = normalizedEmail;
  }

  if (password !== undefined) {
    if (typeof password !== "string" || password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 6 characters"
      });
    }

    student.password = password;
  }

  await student.save();

  res.status(200).json({
    success: true,
    message: "Profile updated successfully",
    student: {
      id: student._id,
      name: student.name,
      email: student.email
    }
  });
};


// =====================================
// 5. DELETE STUDENT ACCOUNT
// DELETE /api/students/me
// =====================================

const deleteMe = async (req, res) => {
  await Student.findByIdAndDelete(req.student._id);

  res.status(200).json({
    success: true,
    message: "Student account deleted successfully"
  });
};


// =====================================
// EXPORT CONTROLLERS
// =====================================

module.exports = {
  signup,
  login,
  getMe,
  updateMe,
  deleteMe
};
