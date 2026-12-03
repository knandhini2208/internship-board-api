
import { useEffect, useState } from "react";
import "./App.css";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const API_URL = `${API_BASE_URL}/internships`;
const APPLICATION_URL = `${API_BASE_URL}/applications`;

const INITIAL_FORM = {
  applicant_name: "",
  applicant_email: "",
  applicant_phone: "",
  college_name: "",
  skills: "",
  resume_url: "",
};

function App() {
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [domain, setDomain] = useState("All");
  const [mode, setMode] = useState("All");

  const [selectedInternship, setSelectedInternship] =
    useState(null);

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState("");

  const [form, setForm] = useState(INITIAL_FORM);

  // Fetch internships from backend
  const fetchInternships = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Unable to load internships.");
      }

      const result = await response.json();

      if (!Array.isArray(result.data)) {
        throw new Error("Invalid internship data received.");
      }

      setInternships(result.data);
    } catch (err) {
      setError(
        err.message || "Something went wrong while loading internships."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInternships();
  }, []);

  // Get unique internship domains
  const domains = [
    "All",
    ...new Set(
      internships
        .map((item) => item.domain)
        .filter(Boolean)
    ),
  ];

  // Search and filter internships
  const filteredInternships = internships.filter((item) => {
    const title = (item.title || "").toLowerCase();
    const itemDomain = (item.domain || "").toLowerCase();
    const searchText = search.toLowerCase();

    const matchesSearch =
      title.includes(searchText) ||
      itemDomain.includes(searchText);

    const matchesDomain =
      domain === "All" || item.domain === domain;

    const matchesMode =
      mode === "All" || item.mode === mode;

    return matchesSearch && matchesDomain && matchesMode;
  });

  // Handle form input changes
  const handleFormChange = (e) => {
    const { name, value } = e.target;

    setForm((previousForm) => ({
      ...previousForm,
      [name]: value,
    }));
  };

  // Open application form
  const openApplicationForm = (internship) => {
    setSelectedInternship(internship);
    setForm({ ...INITIAL_FORM });
    setSubmitError("");
    setSubmitSuccess("");
  };

  // Close application form
  const closeApplicationForm = () => {
    if (submitting) return;

    setSelectedInternship(null);
    setSubmitError("");
    setSubmitSuccess("");
  };

  // Submit internship application
  const handleApplicationSubmit = async (e) => {
    e.preventDefault();

    if (!selectedInternship || submitting) return;

    setSubmitError("");
    setSubmitSuccess("");

    if (!/^\S+@\S+\.\S+$/.test(form.applicant_email.trim())) {
      setSubmitError("Please enter a valid email address.");
      return;
    }

    if (!/^[0-9+\-\s()]{7,20}$/.test(form.applicant_phone.trim())) {
      setSubmitError("Please enter a valid phone number.");
      return;
    }

    try {
      setSubmitting(true);

      const response = await fetch(APPLICATION_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          internship_id: selectedInternship.id,
          ...form,
          applicant_email: form.applicant_email.trim(),
          applicant_phone: form.applicant_phone.trim(),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Application submission failed."
        );
      }

      setSubmitSuccess(
        "Your application was submitted successfully!"
      );

      setForm({ ...INITIAL_FORM });

    } catch (err) {
      setSubmitError(
        err.message || "Unable to submit your application."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="app">

      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="brand">
          Intern<span>Connect</span>
        </div>

        <div className="nav-label">
          Student Career Portal
        </div>
      </nav>

      <main className="container">

        {/* Hero Section */}
        <section className="hero">
          <p className="eyebrow">
            YOUR CAREER STARTS HERE
          </p>

          <h1>
            Find Your Next <span>Opportunity.</span>
          </h1>

          <p className="hero-text">
            Explore internships, discover your interests and take
            the first step towards your professional journey.
          </p>
        </section>

        {/* Search and Filter Section */}
        <section className="search-section">

          <input
            type="search"
            placeholder="Search internships..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search internships"
          />

          <select
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            aria-label="Filter by domain"
          >
            {domains.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            value={mode}
            onChange={(e) => setMode(e.target.value)}
            aria-label="Filter by work mode"
          >
            <option value="All">All Modes</option>
            <option value="Remote">Remote</option>
            <option value="Hybrid">Hybrid</option>
            <option value="On-site">On-site</option>
          </select>

        </section>

        {/* Internship Listing Section */}
        <section className="list-section">

          <div className="section-heading">
            <div>
              <h2>Explore Internships</h2>
              <p>
                Find opportunities that match your skills.
              </p>
            </div>

            <span className="count">
              {filteredInternships.length} Opportunities
            </span>
          </div>

          {/* Loading Message */}
          {loading && (
            <p className="status">
              Loading internships...
            </p>
          )}

          {/* Error Message */}
          {error && (
            <div className="error-box" role="alert">
              <p>{error}</p>

              <button onClick={fetchInternships}>
                Try Again
              </button>
            </div>
          )}

          {/* No Internship Found */}
          {!loading &&
            !error &&
            filteredInternships.length === 0 && (
              <p className="status">
                No internships found. Try another search.
              </p>
            )}

          {/* Internship Cards */}
          {!loading && !error && (
            <div className="internship-grid">

              {filteredInternships.map((item) => (
                <article
                  className="internship-card"
                  key={item.id}
                >

                  <div className="card-top">
                    <span className="card-id">
                      {item.id}
                    </span>

                    <span className="mode">
                      {item.mode || "Not specified"}
                    </span>
                  </div>

                  <h3>
                    {item.title || "Untitled Internship"}
                  </h3>

                  <p className="domain">
                    {item.domain || "General"}
                  </p>

                  <p className="location">
                    📍 {item.location || "Location not specified"}
                  </p>

                  <div className="skills">
                    {(Array.isArray(item.skills)
                      ? item.skills
                      : []
                    ).map((skill, index) => (
                      <span key={`${skill}-${index}`}>
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="card-bottom">
                    <span>
                      {item.openings ?? 0} Openings
                    </span>

                    <button
                      onClick={() =>
                        openApplicationForm(item)
                      }
                    >
                      Apply Now →
                    </button>
                  </div>

                </article>
              ))}

            </div>
          )}

        </section>

        {/* Application Form Modal */}
        {selectedInternship && (
          <div
            className="modal-overlay"
            onClick={closeApplicationForm}
          >

            <section
              className="application-section"
              role="dialog"
              aria-modal="true"
              aria-labelledby="application-title"
              onClick={(e) => e.stopPropagation()}
            >

              <button
                type="button"
                className="modal-close"
                onClick={closeApplicationForm}
                aria-label="Close application form"
                disabled={submitting}
              >
                ×
              </button>

              <h2 id="application-title">
                Apply for {selectedInternship.title}
              </h2>

              <p>
                Complete the form below to submit your application.
              </p>

              <form onSubmit={handleApplicationSubmit}>

                <input
                  name="applicant_name"
                  type="text"
                  placeholder="Full Name"
                  value={form.applicant_name}
                  onChange={handleFormChange}
                  required
                  maxLength={100}
                />

                <input
                  name="applicant_email"
                  type="email"
                  placeholder="Email Address"
                  value={form.applicant_email}
                  onChange={handleFormChange}
                  required
                  maxLength={254}
                />

                <input
                  name="applicant_phone"
                  type="tel"
                  placeholder="Phone Number"
                  value={form.applicant_phone}
                  onChange={handleFormChange}
                  required
                  maxLength={20}
                />

                <input
                  name="college_name"
                  type="text"
                  placeholder="College Name"
                  value={form.college_name}
                  onChange={handleFormChange}
                  required
                  maxLength={150}
                />

                <textarea
                  name="skills"
                  placeholder="Your Skills"
                  value={form.skills}
                  onChange={handleFormChange}
                  required
                  maxLength={1000}
                />

                <input
                  name="resume_url"
                  type="url"
                  placeholder="Resume URL (Google Drive link, etc.)"
                  value={form.resume_url}
                  onChange={handleFormChange}
                  required
                />

                {/* Submission Error */}
                {submitError && (
                  <p className="error-box" role="alert">
                    {submitError}
                  </p>
                )}

                {/* Submission Success */}
                {submitSuccess && (
                  <p
                    className="success-message"
                    role="status"
                  >
                    {submitSuccess}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting || !!submitSuccess}
                >
                  {submitting
                    ? "Submitting..."
                    : submitSuccess
                    ? "Application Submitted"
                    : "Submit Application"}
                </button>

              </form>

            </section>

          </div>
        )}

      </main>

      {/* Footer */}
      <footer>
        © 2026 InternConnect. Built for aspiring professionals.
      </footer>

    </div>
  );
}

export default App;
