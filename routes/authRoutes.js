const express = require("express");
const { register, verifyOtp, login, verifyLoginOtp, resendOtp, getAllUsers } = require("../controllers/authController");
const { registerValidator, verifyValidator, loginValidator, verifyLoginValidator, resendOtpValidator } = require("../validators/authValidator");
const { validate } = require("../middleware/validateMiddleware");

const router = express.Router();


router.post("/register", registerValidator, validate, register);
router.post("/verify", verifyValidator, validate, verifyOtp);
router.post("/login", loginValidator, validate, login);
router.post("/verify-login", verifyLoginValidator, validate, verifyLoginOtp);
router.post("/resend-otp", resendOtpValidator, validate, resendOtp);
router.get("/users", getAllUsers);

module.exports = router;
