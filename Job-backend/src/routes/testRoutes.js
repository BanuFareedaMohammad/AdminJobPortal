const express = require("express");
const router = express.Router();
const sendEmail = require("../config/mail");

/**
 * @swagger
 * tags:
 *   name: Test
 *   description: Test & Utility APIs
 */

/**
 * @swagger
 * /api/test/test-email:
 *   get:
 *     summary: Send test email
 *     tags: [Test]
 *     responses:
 *       200:
 *         description: Email sent successfully
 *       500:
 *         description: Email failed
 */
router.get("/test-email", async (req, res) => {
  try {
    await sendEmail(
      process.env.EMAIL_USER,
      "Test Email",
      "<h3>Email configuration working ✅</h3>"
    );

    res.status(200).json({
      success: true,
      message: "Test email sent successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;
