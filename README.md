# Internship Board – Full Stack Application

A full-stack Internship Board application built with Node.js, Express.js, SQLite and a Vite-powered frontend. It allows users to explore internship opportunities, search and filter listings, and submit internship applications.

## Features

### Frontend
- Responsive internship listing interface.
- Internship search functionality.
- Filter internships by domain and work mode.
- Application submission form.
- Form validation and submission feedback.

### Backend
- RESTful API built with Express.js.
- Full CRUD operations for internship records.
- Search, filtering and pagination.
- Internship application submission.
- Input validation using express-validator.
- Duplicate application prevention.
- Centralized error handling.
- Structured JSON logging.

### Security
- Helmet security headers.
- CORS origin allowlisting.
- API rate limiting.
- Application submission rate limiting.
- Request validation.
- Environment variable configuration.

### Database
- SQLite database using better-sqlite3.
- Automatic database and table initialization.
- Foreign key constraints.
- Duplicate application prevention.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML, CSS, JavaScript | Frontend |
| Vite | Frontend development and build |
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| SQLite | Database |
| better-sqlite3 | Database integration |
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
├── data/
│   └── internships.db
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
├── .env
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
DB_PATH=./data/internships.db
```

Do not commit your `.env` file or database credentials to GitHub.

### 6. Start the backend

```bash
npm start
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

The SQLite database and tables are initialized automatically when the backend starts.

## API Documentation

Base URL:

`http://localhost:5000`

### Health Check

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check API health |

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

Application submissions are validated, and duplicate applications for the same internship and email address are prevented.

## Search, Filtering and Pagination

### Search

```text
GET /api/internships?search=Python
```

### Filter by domain

```text
GET /api/internships?domain=Full Stack Development
```

### Filter by work mode

```text
GET /api/internships?mode=Remote
```

### Combined filtering

```text
GET /api/internships?search=Python&domain=Full Stack Development&mode=Remote
```

### Pagination

```text
GET /api/internships?page=1&limit=5
```

Default page: 1  
Default limit: 5  
Maximum limit: 50

## Database Structure

The application uses two SQLite tables.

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
- Applicant name.
- Valid email address.
- Phone number.
- College name.
- Skills.
- Resume URL.
- Internship ID.

Common HTTP status codes:

| Status | Description |
|---|---|
| 200 | Request successful |
| 201 | Resource created |
| 400 | Validation failed |
| 404 | Resource or route not found |
| 409 | Duplicate application or resource conflict |
| 429 | Rate limit exceeded |
| 500 | Internal server error |

## Sample Internship Data

Five sample internship records are initialized:

1. Frontend Intern
2. API Engineer Intern
3. UI/UX Intern
4. Data Analyst Intern
5. Security Operations Intern

Sample records are inserted using `INSERT OR IGNORE` to avoid duplicate entries during initialization.

## Production Build

To create a production build of the frontend:

```bash
npm run build --prefix frontend
```

The generated production files are placed in the frontend's `dist` directory.

## Author

**K. Nandhini**

GitHub: [knandhini2208](https://github.com/knandhini2208)

## License

This project is licensed under the ISC License.
