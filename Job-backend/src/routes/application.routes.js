const express = require("express");
const router = express.Router();

const protect = require("../middleware/auth.middleware");
const adminOnly = require("../middleware/admin.middleware");

const {
  applyJob,
  getJobApplicants,
  updateApplicantStatus,
  deleteApplicant,
} = require("../controllers/application.controller");

/**
 * @swagger
 * tags:
 *   name: Applications
 *   description: Job Applications APIs
 */

/**
 * Apply for Job
 */
router.post("/jobs/:jobId/apply", applyJob);

/**
 * Admin – Get Applicants for Job
 */
router.get("/jobs/:jobId/applicants", protect, adminOnly, getJobApplicants);

/**
 * Admin – Update Applicant Status
 */
router.put("/applications/:id/status", protect, adminOnly, updateApplicantStatus);

/**
 * Admin – Delete Applicant
 */
router.delete("/applications/:id", protect, adminOnly, deleteApplicant);

module.exports = router;
