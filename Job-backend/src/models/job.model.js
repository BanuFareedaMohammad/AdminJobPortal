const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    jobTitle: { type: String, required: true },
    companyName: { type: String, required: true },
    department: { type: String, required: true },

    workMode: {
      type: String,
      enum: ["Work From Office", "Work From Home", "Hybrid"],
      required: true,
    },

    rolesResponsibilities: { type: String, required: true },

    skills: { type: [String], required: true },

    qualification: { type: String, required: true },

    experience: {
      min: { type: Number, required: true },
      max: { type: Number, required: true },
    },

    salary: {
      min: { type: Number, required: true },
      max: { type: Number, required: true },
    },

    perks: { type: [String], default: [] },

    jobLocation: { type: String, required: true },
    jobLocality: { type: String, required: true },

    openings: { type: Number, required: true },

    applicationDeadline: { type: Date, required: true },

    companyLogo: String,
    whatsappNumber: String,

    status: {
      type: String,
      enum: ["OPEN", "CLOSED"],
      default: "OPEN",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Job", jobSchema);
