
const jwt = require("jsonwebtoken");

const generateToken = (student) => {
  return jwt.sign(
    {
      id: student._id
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || "7d"
    }
  );
};

module.exports = generateToken;
