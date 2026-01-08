const express = require("express");
const router = express.Router();

const {
  adminLogin,
  sendForgotPasswordOTP,
} = require("../controllers/auth.controller");

router.post("/admin/login", adminLogin);
router.post("/forgot-password", sendForgotPasswordOTP);

module.exports = router;
