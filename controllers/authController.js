const User = require("../models/User");
const { generateOtp, sendOtpEmail } = require("../services/otpService.js");
const jwt = require("jsonwebtoken");
// Login (Send OTP)
exports.login = async (req, res, next) => {
  try {
    const { email } = req.body;
    let user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found. Please register first." });
    }
    const otp = generateOtp();
    user.otp = otp;
    await user.save();
    await sendOtpEmail(email, otp);
    res.status(200).json({ message: "OTP sent to email" });
  } catch (error) {
    next(error);
  }
};

// Verify OTP for Login (returns JWT)
exports.verifyLoginOtp = async (req, res, next) => {
  try {
    const { email, otp } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });
    if (user.otp !== otp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }
    user.isVerified = true;
    user.otp = null;
    await user.save();
    // Generate JWT
    const token = jwt.sign({ userId: user._id, email: user.email }, process.env.JWT_SECRET, { expiresIn: "1d" });
    res.status(200).json({ message: "Login successful", token });
  } catch (error) {
    next(error);
  }
};

// Resend OTP
exports.resendOtp = async (req, res, next) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });
    const otp = generateOtp();
    user.otp = otp;
    await user.save();
    await sendOtpEmail(email, otp);
    res.status(200).json({ message: "OTP resent to email" });
  } catch (error) {
    next(error);
  }
};

// Get all users
exports.getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find({}, "_id name email isVerified createdAt updatedAt");
    res.status(200).json({ users });
  } catch (error) {
    next(error);
  }
};

// Register (Send OTP)
exports.register = async (req, res, next) => {
  try {
    const { name, email } = req.body;

    let user = await User.findOne({ email });

    if (user && user.isVerified) {
      return res.status(400).json({ message: "User already registered" });
    }

    const otp = generateOtp();

    if (!user) {
      user = new User({ name, email, otp });
    } else {
      user.otp = otp;
      user.name = name;
    }

    await user.save();

    await sendOtpEmail(email, otp);

    res.status(200).json({ message: "OTP sent to email" });
  } catch (error) {
    next(error);
  }
};

// Verify OTP
exports.verifyOtp = async (req, res, next) => {
  try {
    const { email, otp } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    if (user.otp !== otp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    user.isVerified = true;
    user.otp = null;
    await user.save();

    res.status(200).json({ message: "Signup completed successfully" });
  } catch (error) {
    next(error);
  }
};
