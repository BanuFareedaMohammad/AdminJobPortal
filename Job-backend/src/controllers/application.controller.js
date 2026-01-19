const Application = require("../models/application.model");
const Job = require("../models/job.model");
const sendEmail = require("../config/mail");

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

    // Populate job details for email
    await application.populate("job", "jobTitle companyName");

    // Send email to HR
    const hrEmail = process.env.HR_EMAIL || process.env.EMAIL_USER;
    
    if (!hrEmail) {
      console.warn("⚠️ HR_EMAIL and EMAIL_USER are not set. Skipping HR notification email.");
    }
    
    const emailSubject = `New Job Application: ${application.fullName} - ${job.jobTitle}`;
    
    const emailHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background-color: #4CAF50; color: white; padding: 20px; text-align: center; border-radius: 5px 5px 0 0; }
          .content { background-color: #f9f9f9; padding: 20px; border-radius: 0 0 5px 5px; }
          .section { margin-bottom: 20px; }
          .section-title { font-weight: bold; color: #4CAF50; margin-bottom: 10px; font-size: 16px; }
          .info-row { margin: 8px 0; }
          .label { font-weight: bold; display: inline-block; width: 180px; }
          .value { display: inline-block; }
          .skills { display: inline-block; background-color: #e3f2fd; padding: 4px 8px; margin: 2px; border-radius: 3px; }
          .footer { margin-top: 20px; padding-top: 20px; border-top: 1px solid #ddd; font-size: 12px; color: #666; }
          .button { display: inline-block; padding: 10px 20px; background-color: #4CAF50; color: white; text-decoration: none; border-radius: 5px; margin-top: 10px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2>🎯 New Job Application Received</h2>
          </div>
          <div class="content">
            <div class="section">
              <div class="section-title">📋 Application Details</div>
              <div class="info-row">
                <span class="label">Applicant Name:</span>
                <span class="value">${application.fullName}</span>
              </div>
              <div class="info-row">
                <span class="label">Email:</span>
                <span class="value">${application.email}</span>
              </div>
              <div class="info-row">
                <span class="label">Phone Number:</span>
                <span class="value">${application.phoneNumber}</span>
              </div>
              <div class="info-row">
                <span class="label">Date of Birth:</span>
                <span class="value">${new Date(application.dob).toLocaleDateString()}</span>
              </div>
              <div class="info-row">
                <span class="label">Location:</span>
                <span class="value">${application.location}</span>
              </div>
              <div class="info-row">
                <span class="label">Applicant Type:</span>
                <span class="value"><strong>${application.applicantType}</strong></span>
              </div>
            </div>

            <div class="section">
              <div class="section-title">💼 Job Information</div>
              <div class="info-row">
                <span class="label">Position Applied For:</span>
                <span class="value"><strong>${application.positionAppliedFor}</strong></span>
              </div>
              <div class="info-row">
                <span class="label">Job Title:</span>
                <span class="value">${job.jobTitle}</span>
              </div>
              <div class="info-row">
                <span class="label">Company:</span>
                <span class="value">${job.companyName}</span>
              </div>
            </div>

            <div class="section">
              <div class="section-title">🎓 Educational Background</div>
              <div class="info-row">
                <span class="label">Qualification:</span>
                <span class="value">${application.qualification}</span>
              </div>
              <div class="info-row">
                <span class="label">Specialization:</span>
                <span class="value">${application.specialization}</span>
              </div>
              <div class="info-row">
                <span class="label">University:</span>
                <span class="value">${application.university}</span>
              </div>
              <div class="info-row">
                <span class="label">College:</span>
                <span class="value">${application.college}</span>
              </div>
              <div class="info-row">
                <span class="label">Year of Passout:</span>
                <span class="value">${application.yearOfPassout}</span>
              </div>
            </div>

            ${application.applicantType === "EXPERIENCED" && application.previousCompany ? `
            <div class="section">
              <div class="section-title">💼 Work Experience</div>
              <div class="info-row">
                <span class="label">Previous Company:</span>
                <span class="value">${application.previousCompany}</span>
              </div>
              <div class="info-row">
                <span class="label">Previous Role:</span>
                <span class="value">${application.previousRole || "N/A"}</span>
              </div>
              <div class="info-row">
                <span class="label">Experience Years:</span>
                <span class="value">${application.experienceYears || "N/A"}</span>
              </div>
            </div>
            ` : ""}

            <div class="section">
              <div class="section-title">🛠️ Skills & Preferences</div>
              <div class="info-row">
                <span class="label">Key Skills:</span>
                <div class="value">
                  ${application.keySkills.map(skill => `<span class="skills">${skill}</span>`).join("")}
                </div>
              </div>
              <div class="info-row">
                <span class="label">Preferred Work Mode:</span>
                <span class="value">${application.preferredWorkMode}</span>
              </div>
              <div class="info-row">
                <span class="label">Expected Salary:</span>
                <span class="value"><strong>₹${application.expectedSalary.toLocaleString()}</strong></span>
              </div>
            </div>

            <div class="section">
              <div class="section-title">📝 Why Should We Hire?</div>
              <p style="background-color: white; padding: 15px; border-left: 4px solid #4CAF50; margin: 10px 0;">
                ${application.whyShouldWeHire}
              </p>
            </div>

            <div class="section">
              <div class="section-title">📎 Documents</div>
              <div class="info-row">
                <span class="label">Resume:</span>
                <span class="value"><a href="${application.resumeFile}" target="_blank">View Resume</a></span>
              </div>
              <div class="info-row">
                <span class="label">PAN Card:</span>
                <span class="value"><a href="${application.panFile}" target="_blank">View PAN</a></span>
              </div>
            </div>

            <div class="footer">
              <p><strong>Application ID:</strong> ${application._id}</p>
              <p><strong>Applied On:</strong> ${new Date(application.createdAt).toLocaleString()}</p>
              <p>This is an automated email from the Job Portal System.</p>
            </div>
          </div>
        </div>
      </body>
      </html>
    `;

    // Send email to HR asynchronously (don't wait for it to complete)
    if (hrEmail) {
      sendEmail(hrEmail, emailSubject, emailHtml).catch((error) => {
        console.error("Failed to send email to HR:", error);
        // Don't fail the request if email fails
      });
    } else {
      console.warn("⚠️ HR email not sent: HR_EMAIL environment variable is not set");
    }

    // Send confirmation email to applicant
    const applicantEmailSubject = `Application Received - ${job.jobTitle} at ${job.companyName}`;
    const applicantEmailHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background-color: #4CAF50; color: white; padding: 20px; text-align: center; border-radius: 5px 5px 0 0; }
          .content { background-color: #f9f9f9; padding: 20px; border-radius: 0 0 5px 5px; }
          .message { background-color: white; padding: 15px; border-left: 4px solid #4CAF50; margin: 15px 0; }
          .footer { margin-top: 20px; padding-top: 20px; border-top: 1px solid #ddd; font-size: 12px; color: #666; text-align: center; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2>✅ Application Received Successfully!</h2>
          </div>
          <div class="content">
            <p>Dear <strong>${application.fullName}</strong>,</p>
            
            <div class="message">
              <p>Thank you for applying for the position of <strong>${application.positionAppliedFor}</strong> at <strong>${job.companyName}</strong>.</p>
              <p>We have successfully received your application and our HR team will review it shortly.</p>
            </div>

            <p><strong>Application Details:</strong></p>
            <ul>
              <li><strong>Position:</strong> ${application.positionAppliedFor}</li>
              <li><strong>Company:</strong> ${job.companyName}</li>
              <li><strong>Application ID:</strong> ${application._id}</li>
              <li><strong>Applied On:</strong> ${new Date(application.createdAt).toLocaleString()}</li>
            </ul>

            <p>We will contact you via email or phone if your profile matches our requirements.</p>
            
            <p>Best regards,<br><strong>${job.companyName} HR Team</strong></p>

            <div class="footer">
              <p>This is an automated confirmation email. Please do not reply to this email.</p>
            </div>
          </div>
        </div>
      </body>
      </html>
    `;

    sendEmail(application.email, applicantEmailSubject, applicantEmailHtml).catch((error) => {
      console.error("Failed to send confirmation email to applicant:", error);
    });

    const successMessage = hrEmail 
      ? "Job applied successfully. HR has been notified via email."
      : "Job applied successfully.";

    res.status(201).json({
      success: true,
      message: successMessage,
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
