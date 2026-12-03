# Internship Board – Full Stack Application

A full-stack Internship Board application built using React, Vite, Node.js, Express.js, and PostgreSQL. It allows users to explore internship opportunities, search and filter listings, and submit internship applications.

## Features

### Frontend
- Responsive internship listing interface.
- Internship search functionality.
- Filter internships by domain and work mode.
- Application submission form.
- Form validation and submission feedback.
- Loading, error, and empty states.

### Backend
- RESTful API built with Express.js.
- CRUD endpoints for internship records.
- Internship application submission.
- Server-side validation using express-validator.
- Duplicate application prevention.
- Centralized error handling.
- Structured JSON logging.
- Database health-check endpoint.

### Security
- Helmet security headers.
- CORS origin allowlisting.
- API rate limiting.
- Application submission rate limiting.
- Request validation.
- Environment variable configuration.
- Request body size limit.

### Database
- PostgreSQL database.
- Automatic database table initialization.
- Foreign key constraints.
- Unique constraint to prevent duplicate applications.
- Internship seed data initialization.

## Technologies Used

| Technology | Purpose |
|---|---|
| React | Frontend UI |
| HTML, CSS, JavaScript | Frontend development |
| Vite | Frontend development and build |
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| PostgreSQL | Database |
| pg | PostgreSQL integration |
| express-validator | Input validation |
| Helmet | Security headers |
| CORS | Cross-origin access control |
| express-rate-limit | Rate limiting |
| dotenv | Environment configuration |
| nodemon | Development server |

## Project Structure

```text
internship-board-api/
├── config/
│   └── database.js
├── controllers/
│   ├── internshipController.js
│   └── applicationController.js
├── frontend/
│   ├── src/
│   ├── package.json
│   └── ...
├── middleware/
│   └── validate.js
├── routes/
│   ├── internshipRoutes.js
│   └── applicationRoutes.js
├── utils/
│   └── logger.js
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/knandhini2208/internship-board-api.git
```

### 2. Navigate to the project

```bash
cd internship-board-api
```

### 3. Install backend dependencies

```bash
npm install
```

### 4. Install frontend dependencies

```bash
npm install --prefix frontend
```

### 5. Configure environment variables

Create a `.env` file in the project root:

```env
PORT=5000
DATABASE_URL=your_postgresql_connection_string
FRONTEND_URL=http://localhost:5173
```

Replace the database placeholder with your PostgreSQL connection string.

Never commit `.env` files, passwords, or database credentials to GitHub.

### 6. Start the backend

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 7. Start the frontend

Open a second terminal:

```bash
npm run dev --prefix frontend
```

Open the frontend at:

`http://localhost:5173`

The PostgreSQL tables and sample internship records are initialized when the backend starts.

## API Documentation

Base URL:

`http://localhost:5000`

### Health Check

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check API and database connectivity |

### Internship Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/internships` | Retrieve internships |
| GET | `/api/internships/:id` | Retrieve an internship |
| POST | `/api/internships` | Create an internship |
| PUT | `/api/internships/:id` | Update an internship |
| DELETE | `/api/internships/:id` | Delete an internship |

### Application Endpoint

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/applications` | Submit an internship application |

Application submissions are validated. Duplicate applications for the same internship and email address are prevented by a PostgreSQL unique constraint.

## Database Structure

The application uses two PostgreSQL tables.

### Internships
- id
- title
- domain
- mode
- location
- skills
- openings

### Applications
- id
- internship_id
- applicant_name
- applicant_email
- applicant_phone
- college_name
- skills
- resume_url
- created_at

The applications table references the internships table through a foreign key. A unique constraint prevents duplicate applications for the same internship and email address.

Deleting an internship also deletes its associated applications through the cascade constraint.

## Validation and Error Handling

The API validates internship and application data before processing requests.

Application validation includes:
- Internship ID.
- Applicant name.
- Valid email address.
- Phone number.
- College name.
- Skills.
- Resume URL.

Common HTTP status codes:

| Status | Description |
|---|---|
| 200 | Request successful |
| 201 | Resource created |
| 400 | Validation failed |
| 404 | Resource or route not found |
| 409 | Duplicate application |
| 429 | Rate limit exceeded |
| 500 | Internal server error |
| 503 | Database unavailable |

## Sample Internship Data

Five sample internship records are initialized:

1. Frontend Intern
2. API Engineer Intern
3. UI/UX Intern
4. Data Analyst Intern
5. Security Operations Intern

Existing records are preserved during initialization using PostgreSQL's `ON CONFLICT DO NOTHING`.

## Production Build

To create a production build of the frontend:

```bash
npm run build --prefix frontend
```

The generated production files are placed in the frontend's `dist` directory.

## Author

**K. Nandhini**

GitHub: https://github.com/knandhini2208

## License

This project is licensed under the ISC License.
