
import logger from "../utils/logger.js";
import db from "../config/database.js";

// POST: Submit an application
export const createApplication = (req, res) => {
  try {
    const {
      internship_id,
      applicant_name,
      applicant_email,
      applicant_phone,
      college_name,
      skills,
      resume_url
    } = req.body;

    // Check whether the internship exists
    const internship = db.prepare(
      "SELECT id FROM internships WHERE id = ?"
    ).get(internship_id);

    if (!internship) {
      return res.status(404).json({
        status: "error",
        message: "Internship not found"
      });
    }

    // Save the application
    const result = db.prepare(`
      INSERT INTO applications (
        internship_id,
        applicant_name,
        applicant_email,
        applicant_phone,
        college_name,
        skills,
        resume_url
      )
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(
      internship_id,
      applicant_name,
      applicant_email,
      applicant_phone,
      college_name,
      skills,
      resume_url
    );

    return res.status(201).json({
      status: "success",
      message: "Application submitted successfully",
      applicationId: result.lastInsertRowid
    });

  } catch (error) {

    // Handle duplicate applications
    if (error.code === "SQLITE_CONSTRAINT_UNIQUE") {
      return res.status(409).json({
        status: "error",
        message: "You have already applied for this internship."
      });
    }

    // Log error code without exposing applicant information
    logger.error("application_submission_failed", {
  errorCode: error.code || "UNKNOWN_ERROR"
});

    return res.status(500).json({
      status: "error",
      message: "Unable to submit your application. Please try again."
    });
  }
};
