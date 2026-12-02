
import logger from "../utils/logger.js";
import db from "../config/database.js";

export const createApplication = async (req, res) => {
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

    const internship = await db.query(
      "SELECT id FROM internships WHERE id = $1",
      [internship_id]
    );

    if (!internship.rows.length) {
      return res.status(404).json({
        status: "error",
        message: "Internship not found"
      });
    }

    const result = await db.query(
      `INSERT INTO applications (
        internship_id, applicant_name, applicant_email,
        applicant_phone, college_name, skills, resume_url
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING id`,
      [
        internship_id,
        applicant_name,
        applicant_email,
        applicant_phone,
        college_name,
        skills,
        resume_url
      ]
    );

    return res.status(201).json({
      status: "success",
      message: "Application submitted successfully",
      applicationId: result.rows[0].id
    });

  } catch (error) {
    if (error.code === "23505") {
      return res.status(409).json({
        status: "error",
        message: "You have already applied for this internship."
      });
    }

    logger.error("application_submission_failed", {
      errorCode: error.code || "UNKNOWN_ERROR"
    });

    return res.status(500).json({
      status: "error",
      message: "Unable to submit your application. Please try again."
    });
  }
};
