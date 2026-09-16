import React, { useEffect, useRef, useState } from "react";
import "./JobSearchLab.css";
import { Link } from "react-router-dom";
import { fetchJobSearch } from "../api/jobSearch";

const categories = [
  "All Categories",
  "Software Development",
  "Marketing",
  "Design",
  "Data",
  "Education",
  "Finance",
];

const locations = [
  "All Locations",
  "Karachi",
  "Lahore",
  "Islamabad",
  "Rawalpindi",
  "Remote",
];

const hiringStatuses = [
  { id: "active", label: "Active" },
  { id: "not_hired_yet", label: "Not Hired Yet" },
  { id: "hired", label: "Hired" },
];

function JobSearchLab() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("All Locations");
  const country = "pk";

  const [category, setCategory] = useState("All Categories");
  const [jobType, setJobType] = useState("All Types");

  const [jobs, setJobs] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [warnings, setWarnings] = useState([]);
  const [hasMore, setHasMore] = useState(false);
  const searchRequest = useRef(0);

  const [totalCount, setTotalCount] = useState(0);

  const [page, setPage] = useState(1);

  const [selectedJob, setSelectedJob] = useState(null);
  const [savedJobs, setSavedJobs] = useState([]);

  useEffect(() => {
    if (!selectedJob) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setSelectedJob(null);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [selectedJob]);

  const [showProfile, setShowProfile] = useState(false);

  // --------------------------------------------------
  // SEARCH JOBS
  // --------------------------------------------------

  const searchJobs = async (searchPage = 1) => {
    const requestId = ++searchRequest.current;
    try {
      setLoading(true);
      setError("");
      setWarnings([]);

      const params = new URLSearchParams({
        query: search.trim(),
        location: location === "All Locations" ? "" : location,
        country,
        page: String(searchPage),
        results_per_page: "20",
      });

      const data = await fetchJobSearch(params);
      if (requestId !== searchRequest.current) return;

      setJobs((data.results || []).map(normalizeJob));
      setTotalCount(data.count || 0);
      setWarnings(data.warnings || []);
      setHasMore(data.hasMore ?? searchPage * 20 < (data.count || 0));
      setPage(searchPage);
    } catch (err) {
      if (requestId !== searchRequest.current) return;
      console.error("Job search error:", err);

      setJobs([]);
      setTotalCount(0);

      setError(
        err.message ||
        "Unable to load jobs. Please try again."
      );
    } finally {
      if (requestId === searchRequest.current) setLoading(false);
    }
  };

  const normalizeJob = (job) => {
    const isHired =
      job.hiringStatus === "hired" ||
      job.hiring_status === "hired" ||
      job.isHired === true;

    return {
      ...job,
      id: job.id || job._id,
      provider: job.provider || "resume-builder",
      source: job.source || "ResumeBuilder.pk",
      source_url: job.source_url || job.applicationUrl || "",
      title: job.title || job.jobTitle || "Untitled job",
      company: job.company || job.companyName || "Company not specified",
      job_type: job.job_type || job.jobType || "",
      created_at: job.created_at || job.createdAt,
      updated_at: job.updated_at || job.updatedAt,
      hiringStatus: isHired ? "hired" : "not_hired_yet",
      salary:
        job.salary ||
        (job.salaryMin != null || job.salaryMax != null
          ? {
              min: job.salaryMin,
              max: job.salaryMax,
              currency: job.salaryCurrency || "PKR",
            }
          : null),
    };
  };

  const getHiringStatusClass = (job, status) => {
    const isHired = job.hiringStatus === "hired";
    const isActive =
      isHired
        ? status === "hired"
        : status === "active" || status === "not_hired_yet";

    return isActive ? "active" : "inactive";
  };

  // --------------------------------------------------
  // INITIAL SEARCH
  // --------------------------------------------------

  useEffect(() => {
    searchJobs(1);
    return () => { searchRequest.current += 1; };
  }, []);

  // --------------------------------------------------
  // SAVE / UNSAVE JOB
  // --------------------------------------------------

  const toggleSave = (jobId) => {
    setSavedJobs((current) =>
      current.includes(jobId)
        ? current.filter((id) => id !== jobId)
        : [...current, jobId]
    );
  };

  // --------------------------------------------------
  // FORMAT SALARY
  // --------------------------------------------------

  const formatSalary = (salary) => {
    if (!salary) {
      return null;
    }

    // Jooble salary is currently a string
    if (typeof salary === "string") {
      return salary;
    }

    // Adzuna salary is an object
    if (typeof salary === "object") {
      const min = salary.min;
      const max = salary.max;

      if (min == null && max == null) {
        return null;
      }

      if (min != null && max != null) {
        const range = `${Number(min).toLocaleString()} - ${Number(
          max
        ).toLocaleString()}`;

        return salary.currency ? `${salary.currency} ${range}` : range;
      }

      if (min != null) {
        return `From ${salary.currency ? `${salary.currency} ` : ""}${Number(
          min
        ).toLocaleString()}`;
      }

      if (max != null) {
        return `Up to ${salary.currency ? `${salary.currency} ` : ""}${Number(
          max
        ).toLocaleString()}`;
      }
    }

    return null;
  };

  // --------------------------------------------------
  // FORMAT DATE
  // --------------------------------------------------

  const formatDate = (date) => {
    if (!date) {
      return null;
    }

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return null;
    }

    const now = new Date();

    const difference =
      now.getTime() - parsedDate.getTime();

    const days = Math.floor(
      difference / (1000 * 60 * 60 * 24)
    );

    if (days <= 0) {
      return "Today";
    }

    if (days === 1) {
      return "1 day ago";
    }

    if (days < 30) {
      return `${days} days ago`;
    }

    return parsedDate.toLocaleDateString();
  };

  // --------------------------------------------------
  // GET JOB DATE
  // --------------------------------------------------

  const getJobDate = (job) => {
    return (
      job.updated_at ||
      job.created_at ||
      null
    );
  };

  // --------------------------------------------------
  // FRONTEND CATEGORY FILTER
  // --------------------------------------------------

  const filteredJobs = jobs.filter((job) => {
    if (
      category !== "All Categories" &&
      job.category &&
      job.category !== category
    ) {
      return false;
    }

    if (
      jobType !== "All Types" &&
      job.job_type &&
      job.job_type !== jobType
    ) {
      return false;
    }

    return true;
  });

  // --------------------------------------------------
  // CLEAR FILTERS
  // --------------------------------------------------

  const clearFilters = () => {
    setSearch("");
    setLocation("All Locations");
    setCategory("All Categories");
    setJobType("All Types");
  };

  // --------------------------------------------------
  // RENDER
  // --------------------------------------------------

  return (
    <div className="job-lab">

      {/* ==================================================
          HEADER
      ================================================== */}

      <header className="job-lab-header">

        <div className="job-lab-logo">

          <span className="job-lab-logo-mark">
            RB
          </span>

          <div>
            <strong>ResumeBuilder</strong>
            <span>Job Search</span>
          </div>

        </div>

        <div className="job-lab-header-right">

          <span className="lab-badge">
            PRIVATE LAB
          </span>

          <button
            className="profile-button"
            onClick={() => setShowProfile(true)}
          >
            My Job Profile
          </button>

          <Link to="/employers/post-job" className="post-job-button">
            Post a Job
          </Link>

        </div>

      </header>


      {/* ==================================================
          HERO
      ================================================== */}

      <section className="job-hero">

        <div className="job-hero-content">

          <span className="hero-label">
            FIND YOUR NEXT OPPORTUNITY
          </span>

          <h1>
            Find jobs that match
            <span> your resume.</span>
          </h1>

          <p>
            Search thousands of opportunities and discover
            jobs that fit your skills, experience and career
            goals.
          </p>


          {/* SEARCH BOX */}

          <div className="job-search-box">

            <div className="search-field search-keyword">

              <span className="search-icon">
                ⌕
              </span>

              <input
                type="text"
                placeholder="Job title, skills or company"
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    searchJobs(1);
                  }
                }}
              />

            </div>


            <div className="search-field">

              <span className="search-icon">
                ⌖
              </span>

              <select
                value={location}
                onChange={(e) => {
                  const newLocation =
                    e.target.value;

                  setLocation(newLocation);
                }}
              >

                {locations.map((item) => (
                  <option
                    key={item}
                    value={item}
                  >
                    {item}
                  </option>
                ))}

              </select>

            </div>


            <button
              className="search-button"
              onClick={() => searchJobs(1)}
              disabled={loading}
            >
              {loading
                ? "Searching..."
                : "Search Jobs"}
            </button>

          </div>

        </div>

      </section>


      {/* ==================================================
          RESUME CONNECTION
      ================================================== */}

      <section className="resume-match-banner">

        <div className="resume-match-icon">
          ✓
        </div>

        <div className="resume-match-content">

          <strong>
            Your resume is ready
          </strong>

          <span>
            Based on your current resume, we can show
            you jobs that match your skills and experience.
          </span>

        </div>

        <button
          onClick={() => setShowProfile(true)}
        >
          View My Job Profile
        </button>

      </section>


      {/* ==================================================
          MAIN CONTENT
      ================================================== */}

      <main className="job-main">

        {/* RESULTS HEADER */}

        <div className="job-results-header">

          <div>

            <span className="results-label">
              JOB OPPORTUNITIES
            </span>

            <h2>
              {loading
                ? "Searching jobs..."
                : `${totalCount.toLocaleString()} jobs found`}
            </h2>

          </div>


          <select className="sort-select">

            <option>
              Best Match
            </option>

            <option>
              Most Recent
            </option>

            <option>
              Highest Salary
            </option>

          </select>

        </div>


        {warnings.length > 0 && (
          <p role="status">{warnings.join(" ")}</p>
        )}

        {/* ERROR */}

        {error && (
          <div className="no-results">

            <div>!</div>

            <h3>
              Unable to load jobs
            </h3>

            <p>
              {error}
            </p>

            <button
              className="primary-button"
              onClick={() => searchJobs(page)}
            >
              Try Again
            </button>

          </div>
        )}


        {/* JOB LAYOUT */}

        {!error && (
          <div className="job-layout">


            {/* ==================================================
                FILTERS
            ================================================== */}

            <aside className="job-filters">

              <div className="filter-header">

                <strong>
                  Filters
                </strong>

                <button
                  onClick={clearFilters}
                >
                  Clear
                </button>

              </div>


              {/* LOCATION */}

              <div className="filter-group">

                <label>
                  Location
                </label>

                {locations
                  .slice(1)
                  .map((item) => (

                    <label
                      className="check-row"
                      key={item}
                    >

                      <input
                        type="checkbox"
                        checked={
                          location === item
                        }
                        onChange={() =>
                          setLocation(
                            location === item
                              ? "All Locations"
                              : item
                          )
                        }
                      />

                      <span>
                        {item}
                      </span>

                    </label>

                  ))}

              </div>


              {/* JOB TYPE */}

              <div className="filter-group">

                <label>
                  Job Type
                </label>

                {[
                  "Full Time",
                  "Part Time",
                  "Contract",
                ].map((item) => (

                  <label
                    className="check-row"
                    key={item}
                  >

                    <input
                      type="checkbox"
                      checked={
                        jobType === item
                      }
                      onChange={() =>
                        setJobType(
                          jobType === item
                            ? "All Types"
                            : item
                        )
                      }
                    />

                    <span>
                      {item}
                    </span>

                  </label>

                ))}

              </div>


              {/* CATEGORY */}

              <div className="filter-group">

                <label>
                  Category
                </label>

                <select
                  className="filter-select"
                  value={category}
                  onChange={(e) =>
                    setCategory(e.target.value)
                  }
                >

                  {categories.map((item) => (
                    <option
                      key={item}
                      value={item}
                    >
                      {item}
                    </option>
                  ))}

                </select>

              </div>


              {/* PROFILE CARD */}

              <div className="profile-card">

                <div className="profile-card-icon">
                  ✦
                </div>

                <h3>
                  Get better matches
                </h3>

                <p>
                  Complete your job profile so we can
                  recommend opportunities specifically
                  for you.
                </p>

                <button
                  onClick={() =>
                    setShowProfile(true)
                  }
                >
                  Complete Profile
                </button>

              </div>

            </aside>


            {/* ==================================================
                JOB LIST
            ================================================== */}

            <section className="job-list">

              {/* LOADING */}

              {loading && (
                <div className="no-results">

                  <div>⌕</div>

                  <h3>
                    Finding jobs...
                  </h3>

                  <p>
                    We're searching available job
                    opportunities for you.
                  </p>

                </div>
              )}


              {/* EMPTY */}

              {!loading &&
                filteredJobs.length === 0 && (

                  <div className="no-results">

                    <div>⌕</div>

                    <h3>
                      No jobs found
                    </h3>

                    <p>
                      Try changing your search or filters.
                    </p>

                  </div>

                )}


              {/* JOB CARDS */}

              {!loading &&
                filteredJobs.map((job) => {

                  const salary =
                    formatSalary(job.salary);

                  const posted =
                    formatDate(
                      getJobDate(job)
                    );

                  return (

                    <article
                      className="job-card"
                      key={`${job.provider}-${job.id}`}
                    >

                      {/* JOB TOP */}

                      <div className="job-card-top">

                        <div className="company-logo">
                          {(job.company ||
                            "J"
                          )
                            .charAt(0)
                            .toUpperCase()}
                        </div>


                        <div className="job-title-area">

                          <button
                            className="job-title"
                            onClick={() =>
                              setSelectedJob(job)
                            }
                          >
                            {job.title}
                          </button>

                          <div className="company-name">
                            {job.company ||
                              "Company not specified"}
                          </div>

                        </div>


                        {/* SAVE */}

                        <button
                          className={`save-button ${savedJobs.includes(
                            job.id
                          )
                              ? "saved"
                              : ""
                            }`}
                          onClick={() =>
                            toggleSave(job.id)
                          }
                          title="Save job"
                        >
                          {savedJobs.includes(
                            job.id
                          )
                            ? "♥"
                            : "♡"}
                        </button>

                      </div>


                      {/* META */}

                      <div className="job-meta">

                        {job.location && (
                          <span>
                            ⌖ {job.location}
                          </span>
                        )}

                        {job.job_type && (
                          <span>
                            ◷ {job.job_type}
                          </span>
                        )}

                        {job.category && (
                          <span>
                            ▣ {job.category}
                          </span>
                        )}

                      </div>


                      {/* SALARY */}

                      {salary && (
                        <div className="job-salary">
                          {salary}
                        </div>
                      )}


                      {/* DESCRIPTION */}

                      <div className="job-description">

                        {job.description ||
                          "No job description available."}

                      </div>


                      {/* BOTTOM */}

                      <div className="job-card-bottom">

                        <div className="job-source">

                          <strong>
                            Source
                          </strong>

                          <small>
                            {job.source ||
                              job.provider}
                          </small>

                        </div>


                        <div className="job-actions">

                          <button
                            className="secondary-button"
                            onClick={() =>
                              setSelectedJob(job)
                            }
                          >
                            View Job
                          </button>


                          <button
                            className="primary-button"
                            onClick={() =>
                              setSelectedJob(job)
                            }
                          >
                            Improve My Resume
                          </button>

                        </div>

                      </div>


                      {/* FOOTER */}

                      <div className="job-footer">

                        <div className="skills">

                          {job.category && (
                            <span>
                              {job.category}
                            </span>
                          )}

                          {job.job_type && (
                            <span>
                              {job.job_type}
                            </span>
                          )}

                          <span>
                            {job.provider ===
                              "adzuna"
                              ? "Adzuna"
                              : job.provider === "jooble"
                                ? "Jooble"
                                : "ResumeBuilder.pk"}
                          </span>

                        </div>

                        <div className="job-hiring-statuses" aria-label="Hiring status">
                          {hiringStatuses.map((status) => (
                            <span
                              key={status.id}
                              className={`job-hiring-status ${status.id} ${getHiringStatusClass(job, status.id)}`}
                            >
                              {status.label}
                            </span>
                          ))}
                        </div>


                        {posted && (
                          <span className="posted">
                            {posted}
                          </span>
                        )}

                      </div>

                    </article>

                  );
                })}


              {/* PAGINATION */}

              {!loading &&
                (jobs.length > 0 || page > 1 || hasMore) && (

                  <div className="job-pagination">

                    <button
                      className="secondary-button"
                      disabled={page <= 1}
                      onClick={() =>
                        searchJobs(page - 1)
                      }
                    >
                      Previous
                    </button>

                    <span>
                      Page {page}
                    </span>

                    <button
                      className="secondary-button"
                      disabled={
                        !hasMore
                      }
                      onClick={() =>
                        searchJobs(page + 1)
                      }
                    >
                      Next
                    </button>

                  </div>

                )}

            </section>

          </div>
        )}

      </main>


      {/* ==================================================
          JOB MODAL
      ================================================== */}

      {selectedJob && (

        <div
          className="modal-overlay"
          onClick={() =>
            setSelectedJob(null)
          }
        >

          <div
            className="job-modal"
            role="dialog"
            aria-modal="true"
            aria-label={selectedJob.title || "Job details"}
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <button
              className="modal-close"
              type="button"
              aria-label="Close job details"
              onClick={() =>
                setSelectedJob(null)
              }
            >
              ×
            </button>


            <div className="job-modal-content">
            <div className="modal-company-logo">

              {(selectedJob.company ||
                "J"
              )
                .charAt(0)
                .toUpperCase()}

            </div>


            {selectedJob.category && (
              <span className="modal-label">
                {selectedJob.category}
              </span>
            )}


            <h2>
              {selectedJob.title}
            </h2>


            <h3>
              {selectedJob.company ||
                "Company not specified"}
            </h3>


            <div className="modal-meta">

              {selectedJob.location && (
                <span>
                  ⌖ {selectedJob.location}
                </span>
              )}

              {selectedJob.job_type && (
                <span>
                  ◷ {selectedJob.job_type}
                </span>
              )}

            </div>

            <div className="job-hiring-statuses modal-hiring-statuses" aria-label="Hiring status">
              {hiringStatuses.map((status) => (
                <span
                  key={status.id}
                  className={`job-hiring-status ${status.id} ${getHiringStatusClass(selectedJob, status.id)}`}
                >
                  {status.label}
                </span>
              ))}
            </div>


            {/* SALARY */}

            {formatSalary(
              selectedJob.salary
            ) && (

                <div className="modal-section">

                  <h4>
                    Salary
                  </h4>

                  <p>
                    {formatSalary(
                      selectedJob.salary
                    )}
                  </p>

                </div>

              )}


            {/* DESCRIPTION */}

            <div className="modal-section">

              <h4>
                About this job
              </h4>

              <p>
                {selectedJob.description ||
                  "No job description available."}
              </p>

            </div>


            {/* SOURCE */}

            <div className="modal-section">

              <h4>
                Job Source
              </h4>

              <p>
                {selectedJob.source ||
                  selectedJob.provider}
              </p>

            </div>


            {/* ACTIONS */}

            <div className="modal-actions">

              <button
                className="secondary-button"
                onClick={() =>
                  toggleSave(
                    selectedJob.id
                  )
                }
              >
                {savedJobs.includes(
                  selectedJob.id
                )
                  ? "Saved"
                  : "Save Job"}
              </button>


              <button
                className="primary-button large"
                onClick={() => {

                  if (
                    selectedJob.source_url
                  ) {
                    window.open(
                      selectedJob.source_url,
                      "_blank",
                      "noopener,noreferrer"
                    );
                  }

                }}
              >
                View / Apply
              </button>

            </div>


            {/* PROVIDER ATTRIBUTION */}

            {selectedJob.provider ===
              "adzuna" && (

                <div className="job-attribution">

                  Jobs by Adzuna

                </div>

              )}

            </div>

          </div>

        </div>

      )}


      {/* ==================================================
          PROFILE MODAL
      ================================================== */}

      {showProfile && (

        <div
          className="modal-overlay"
          onClick={() =>
            setShowProfile(false)
          }
        >

          <div
            className="profile-modal"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <button
              className="modal-close"
              onClick={() =>
                setShowProfile(false)
              }
            >
              ×
            </button>


            <span className="modal-label">
              YOUR JOB PROFILE
            </span>


            <h2>
              Find jobs made for you
            </h2>


            <p>
              This is where your ResumeBuilder
              profile will eventually connect directly
              with the job matching system.
            </p>


            <div className="profile-preview">

              <div>
                <span>
                  Target Role
                </span>

                <strong>
                  Full Stack Developer
                </strong>
              </div>


              <div>
                <span>
                  Experience
                </span>

                <strong>
                  3 Years
                </strong>
              </div>


              <div>
                <span>
                  Location
                </span>

                <strong>
                  Karachi / Remote
                </strong>
              </div>


              <div>
                <span>
                  Skills
                </span>

                <strong>
                  React, Node.js, MongoDB
                </strong>
              </div>

            </div>


            <div className="profile-coming">

              <span>
                ✦
              </span>

              <div>

                <strong>
                  Coming in the next stage
                </strong>

                <p>
                  Your actual ResumeBuilder resume
                  will automatically be analyzed and
                  matched against available jobs.
                </p>

              </div>

            </div>


            <button
              className="primary-button full"
              onClick={() =>
                setShowProfile(false)
              }
            >
              Continue
            </button>

          </div>

        </div>

      )}

    </div>
  );
}

export default JobSearchLab;
