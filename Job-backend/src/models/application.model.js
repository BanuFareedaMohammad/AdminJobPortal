const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: true,
    },

    applicantType: {
      type: String,
      enum: ["FRESHER", "EXPERIENCED"],
      required: true,
    },

    fullName: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
    },

    phoneNumber: {
      type: String,
      required: true,
    },

    dob: {
      type: Date,
      required: true,
    },

    location: {
      type: String,
      required: true,
    },

    panFile: {
      type: String, // file path / cloud URL
      required: true,
    },

    resumeFile: {
      type: String, // file path / cloud URL
      required: true,
    },

    qualification: {
      type: String,
      required: true,
    },

    specialization: {
      type: String,
      required: true,
    },

    university: {
      type: String,
      required: true,
    },

    college: {
      type: String,
      required: true,
    },

    yearOfPassout: {
      type: Number,
      required: true,
    },

    positionAppliedFor: {
      type: String,
      required: true,
    },

    preferredWorkMode: {
      type: String,
      enum: ["Work From Office", "Work From Home", "Hybrid"],
      required: true,
    },

    keySkills: {
      type: [String],
      required: true,
    },

    expectedSalary: {
      type: Number,
      required: true,
    },

    whyShouldWeHire: {
      type: String,
      required: true,
    },

    // 🔹 Experienced Only
    previousCompany: String,
    previousRole: String,
    experienceYears: Number,

    // 🔹 Admin Action
    status: {
      type: String,
      enum: ["APPLIED", "SHORTLISTED", "REJECTED"],
      default: "APPLIED",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Application", applicationSchema);
