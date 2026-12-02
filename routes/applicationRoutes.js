
import express from "express";
import { body } from "express-validator";

import {
  getApplications,
  createApplication
} from "../controllers/applicationController.js";

import { validateRequest } from "../middleware/validate.js";

const router = express.Router();

// Get all applications
router.get("/", getApplications);

// Submit an application with server-side validation
router.post(
  "/",
  [
    body("internship_id")
      .isString()
      .withMessage("Internship ID must be text.")
      .bail()
      .trim()
      .notEmpty()
      .withMessage("Internship ID is required.")
      .isLength({ max: 30 }),

    body("applicant_name")
      .isString()
      .withMessage("Name must be text.")
      .bail()
      .trim()
      .isLength({ min: 2, max: 100 })
      .withMessage("Name must be between 2 and 100 characters."),

    body("applicant_email")
      .isEmail()
      .withMessage("Enter a valid email address.")
      .bail()
      .normalizeEmail(),

    body("applicant_phone")
      .isString()
      .withMessage("Phone number must be text.")
      .bail()
      .trim()
      .matches(/^\+?[0-9\s()-]+$/)
      .withMessage("Enter a valid phone number.")
      .bail()
      .custom((value) => {
        const digits = value.replace(/\D/g, "");
        return digits.length >= 7 && digits.length <= 15;
      })
      .withMessage("Phone number must contain 7 to 15 digits."),

    body("college_name")
      .isString()
      .withMessage("College name must be text.")
      .bail()
      .trim()
      .isLength({ min: 2, max: 150 })
      .withMessage("College name must be between 2 and 150 characters."),

    body("skills")
      .isString()
      .withMessage("Skills must be text.")
      .bail()
      .trim()
      .isLength({ min: 2, max: 1000 })
      .withMessage("Skills must be between 2 and 1000 characters."),

    body("resume_url")
      .isString()
      .withMessage("Resume URL must be text.")
      .bail()
      .trim()
      .isURL({
        protocols: ["http", "https"],
        require_protocol: true
      })
      .withMessage("Enter a valid HTTP or HTTPS resume URL.")
  ],
  validateRequest,
  createApplication
);

export default router;
