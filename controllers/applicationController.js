
import db from "../config/database.js";

// GET: Fetch all applications
export const getApplications = (req, res) => {
  try {
    const applications = db.prepare(`
      SELECT id, internship_id, applicant_name, applicant_email,
             applicant_phone, college_name, skills, resume_url, created_at
      FROM applications
      ORDER BY id DESC
    `).all();

    res.json({
      status: "success",
      count: applications.length,
      data: applications
    });
  } catch (error) {
    console.error("Fetch applications error:", error);
    res.status(500).json({
      status: "error",
      message: "Unable to fetch applications"
    });
  }
};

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

    const internship = db.prepare(
      "SELECT id FROM internships WHERE id = ?"
    ).get(internship_id);

    if (!internship) {
      return res.status(404).json({
        status: "error",
        message: "Internship not found"
      });
    }

    const result = db.prepare(`
      INSERT INTO applications (
        internship_id, applicant_name, applicant_email,
        applicant_phone, college_name, skills, resume_url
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

    res.status(201).json({
      status: "success",
      message: "Application submitted successfully",
      applicationId: result.lastInsertRowid
    });

  } catch (error) {
    console.error("Application submission error:", error);
    res.status(500).json({
      status: "error",
      message: "Unable to submit application"
    });
  }
};
