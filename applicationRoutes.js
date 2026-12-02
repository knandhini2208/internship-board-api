
import express from "express";
import { body } from "express-validator";
import { submitApplication } from "../controllers/applicationController.js";
import { validateRequest } from "../middleware/validate.js";

const router = express.Router();

router.post(
  "/",
  [
    body("internship_id")
      .trim()
      .notEmpty()
      .withMessage("Internship ID is required."),

    body("applicant_name")
      .trim()
      .isLength({ min: 2, max: 100 })
      .withMessage("Name must be between 2 and 100 characters."),

    body("applicant_email")
      .trim()
      .isEmail()
      .withMessage("Enter a valid email address.")
      .normalizeEmail(),

    body("applicant_phone")
      .trim()
      .matches(/^\+?[0-9\s()-]{7,20}$/)
      .withMessage("Enter a valid phone number."),

    body("college_name")
      .trim()
      .isLength({ min: 2, max: 150 })
      .withMessage("College name must be between 2 and 150 characters."),

    body("skills")
      .trim()
      .isLength({ min: 2, max: 500 })
      .withMessage("Please enter your skills."),

    body("resume_url")
      .trim()
      .isURL({ protocols: ["https"], require_protocol: true })
      .withMessage("Enter a valid HTTPS resume link.")
  ],
  validateRequest,
  submitApplication
);

export default router;
