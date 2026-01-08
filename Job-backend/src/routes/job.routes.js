const express = require("express");
const router = express.Router();

const protect = require("../middleware/auth.middleware");
const adminOnly = require("../middleware/admin.middleware");

const {
  createJob,
  getAllJobs,
  getJobById,
  updateJob,
  deleteJob,
} = require("../controllers/job.controller");

// Create Job
router.post("/", protect, adminOnly, createJob);

// Get All Jobs
router.get("/", getAllJobs);

// Get Job By ID
router.get("/:id", getJobById);

// Update Job By ID (Admin)
router.put("/:id", protect, adminOnly, updateJob);

// Delete Job By ID (Admin)
router.delete("/:id", protect, adminOnly, deleteJob);

module.exports = router;
