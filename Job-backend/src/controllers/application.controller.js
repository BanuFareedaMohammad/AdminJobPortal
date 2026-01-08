const Application = require("../models/application.model");
const Job = require("../models/job.model");

/**
 * @desc Apply for Job (Fresher / Experienced)
 */
exports.applyJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);
    if (!job) {
      return res.status(404).json({ success: false, message: "Job not found" });
    }

    const application = await Application.create({
      ...req.body,
      job: job._id,
    });

    res.status(201).json({
      success: true,
      message: "Job applied successfully",
      application,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc Get Applicants for a Job (Admin)
 */
exports.getJobApplicants = async (req, res) => {
  try {
    const applicants = await Application.find({ job: req.params.jobId })
      .populate("job", "jobTitle companyName")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: applicants.length,
      applicants,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc Update Applicant Status (SHORTLIST / REJECT)
 */
exports.updateApplicantStatus = async (req, res) => {
  const { status } = req.body;

  const applicant = await Application.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true }
  );

  if (!applicant) {
    return res.status(404).json({ success: false, message: "Applicant not found" });
  }

  res.status(200).json({
    success: true,
    message: "Applicant status updated",
    applicant,
  });
};

/**
 * @desc Delete Applicant (Admin)
 */
exports.deleteApplicant = async (req, res) => {
  const applicant = await Application.findByIdAndDelete(req.params.id);

  if (!applicant) {
    return res.status(404).json({ success: false, message: "Applicant not found" });
  }

  res.status(200).json({
    success: true,
    message: "Applicant deleted successfully",
  });
};
