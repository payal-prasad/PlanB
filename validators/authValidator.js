const { body } = require("express-validator");

exports.registerValidator = [
  body("name").notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("Valid email is required")
];

exports.verifyValidator = [
  body("email").isEmail().withMessage("Valid email is required"),
  body("otp").isLength({ min: 6, max: 6 }).withMessage("OTP must be 6 digits")
];

exports.loginValidator = [
  body("email").isEmail().withMessage("Valid email is required")
];

exports.verifyLoginValidator = [
  body("email").isEmail().withMessage("Valid email is required"),
  body("otp").isLength({ min: 6, max: 6 }).withMessage("OTP must be 6 digits")
];

exports.resendOtpValidator = [
  body("email").isEmail().withMessage("Valid email is required")
];
