import dotenv from "dotenv";
import pg from "pg";
import logger from "../utils/logger.js";

dotenv.config();

const { Pool } = pg;

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is missing from .env");
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

export const initializeDatabase = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS internships (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      domain TEXT NOT NULL,
      mode TEXT NOT NULL,
      location TEXT NOT NULL,
      skills JSONB NOT NULL,
      openings INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS applications (
      id BIGSERIAL PRIMARY KEY,
      internship_id TEXT NOT NULL REFERENCES internships(id)
        ON DELETE CASCADE,
      applicant_name TEXT NOT NULL,
      applicant_email TEXT NOT NULL,
      applicant_phone TEXT NOT NULL DEFAULT '',
      college_name TEXT NOT NULL DEFAULT '',
      skills TEXT NOT NULL DEFAULT '',
      resume_url TEXT NOT NULL DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
      UNIQUE (internship_id, applicant_email)
    );
  `);

  const internships = [
    {
      id: "INT-101",
      title: "Frontend Intern",
      domain: "Full Stack Development",
      mode: "Remote",
      location: "India",
      skills: ["HTML", "CSS", "JavaScript"],
      openings: 3
    },
    {
      id: "INT-102",
      title: "API Engineer Intern",
      domain: "Full Stack Development",
      mode: "Hybrid",
      location: "Pune",
      skills: ["Node.js", "SQL", "Testing"],
      openings: 2
    },
    {
      id: "INT-103",
      title: "UI/UX Intern",
      domain: "UI/UX",
      mode: "Remote",
      location: "India",
      skills: ["Figma", "Research", "Accessibility"],
      openings: 1
    },
    {
      id: "INT-104",
      title: "Data Analyst Intern",
      domain: "Data Analytics",
      mode: "On-site",
      location: "Bengaluru",
      skills: ["Excel", "SQL", "Data visualisation"],
      openings: 2
    },
    {
      id: "INT-105",
      title: "Security Operations Intern",
      domain: "Cyber Security",
      mode: "Remote",
      location: "India",
      skills: ["Linux", "Logs", "Networking"],
      openings: 1
    }
  ];

  for (const item of internships) {
    await pool.query(
      `INSERT INTO internships
       (id, title, domain, mode, location, skills, openings)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       ON CONFLICT (id) DO NOTHING`,
      [
        item.id,
        item.title,
        item.domain,
        item.mode,
        item.location,
        JSON.stringify(item.skills),
        item.openings
      ]
    );
  }

  logger.info("postgres_database_connected");
};

// Check whether PostgreSQL is reachable
export const checkDatabase = async () => {
  await pool.query("SELECT 1");
  return true;
};

export default pool;