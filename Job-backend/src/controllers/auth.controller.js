const sendEmail = require("../config/mail");

const Admin=require("../models/admin.model")

const bcrypt=require("bcryptjs");
const jwt=require("jsonwebtoken");
const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check admin
    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // ✅ Generate JWT (CORRECT PLACE)
    const token = jwt.sign(
      { id: admin._id, role: "admin" },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    return res.status(200).json({
      success: true,
      message: "Admin login successful",
      token,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};




const sendForgotPasswordOTP = async (req, res) => {
  const { email } = req.body;

  const otp = Math.floor(100000 + Math.random() * 900000);

  await sendEmail(
    email,
    "Password Reset OTP",
    `<h2>Your OTP is: <b>${otp}</b></h2>
     <p>This OTP is valid for 10 minutes.</p>`
  );

  res.status(200).json({
    success: true,
    message: "OTP sent to email",
  });
};

module.exports = { sendForgotPasswordOTP , adminLogin};
