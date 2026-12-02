
import db from "../config/database.js";

const formatInternship = (item) => ({
  ...item,
  skills: typeof item.skills === "string"
    ? JSON.parse(item.skills)
    : item.skills
});

// GET: List internships
export const getInternships = async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const limit = Math.min(50, Math.max(1, parseInt(req.query.limit) || 5));
  const offset = (page - 1) * limit;
  const { search, domain, mode } = req.query;

  const conditions = [];
  const params = [];

  if (search) {
    params.push(`%${search}%`);
    conditions.push(
      `(title ILIKE $${params.length} OR domain ILIKE $${params.length})`
    );
  }

  if (domain) {
    params.push(domain);
    conditions.push(`domain = $${params.length}`);
  }

  if (mode) {
    params.push(mode);
    conditions.push(`mode = $${params.length}`);
  }

  const whereClause = conditions.length
    ? `WHERE ${conditions.join(" AND ")}`
    : "";

  const countResult = await db.query(
    `SELECT COUNT(*) FROM internships ${whereClause}`,
    params
  );

  const records = await db.query(
    `SELECT * FROM internships
     ${whereClause}
     ORDER BY id
     LIMIT $${params.length + 1}
     OFFSET $${params.length + 2}`,
    [...params, limit, offset]
  );

  const total = Number(countResult.rows[0].count);

  res.json({
    status: "success",
    data: records.rows.map(formatInternship),
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit)
    }
  });
};

// GET: Get internship by ID
export const getInternshipById = async (req, res) => {
  const result = await db.query(
    "SELECT * FROM internships WHERE id = $1",
    [req.params.id]
  );

  if (!result.rows.length) {
    return res.status(404).json({
      status: "error",
      message: "Internship not found"
    });
  }

  res.json({
    status: "success",
    data: formatInternship(result.rows[0])
  });
};

// POST: Create internship
export const createInternship = async (req, res) => {
  const { id, title, domain, mode, location, skills, openings } = req.body;

  const result = await db.query(
    `INSERT INTO internships
     (id, title, domain, mode, location, skills, openings)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     ON CONFLICT (id) DO NOTHING
     RETURNING *`,
    [id, title, domain, mode, location, JSON.stringify(skills), openings]
  );

  if (!result.rows.length) {
    return res.status(409).json({
      status: "error",
      message: "Internship ID already exists"
    });
  }

  res.status(201).json({
    status: "success",
    message: "Internship created successfully",
    data: formatInternship(result.rows[0])
  });
};

// PUT: Update internship
export const updateInternship = async (req, res) => {
  const { title, domain, mode, location, skills, openings } = req.body;

  const result = await db.query(
    `UPDATE internships
     SET title = $1, domain = $2, mode = $3,
         location = $4, skills = $5, openings = $6
     WHERE id = $7
     RETURNING *`,
    [
      title, domain, mode, location,
      JSON.stringify(skills), openings, req.params.id
    ]
  );

  if (!result.rows.length) {
    return res.status(404).json({
      status: "error",
      message: "Internship not found"
    });
  }

  res.json({
    status: "success",
    message: "Internship updated successfully",
    data: formatInternship(result.rows[0])
  });
};

// DELETE: Delete internship
export const deleteInternship = async (req, res) => {
  const result = await db.query(
    "DELETE FROM internships WHERE id = $1",
    [req.params.id]
  );

  if (result.rowCount === 0) {
    return res.status(404).json({
      status: "error",
      message: "Internship not found"
    });
  }

  res.json({
    status: "success",
    message: "Internship deleted successfully"
  });
};
