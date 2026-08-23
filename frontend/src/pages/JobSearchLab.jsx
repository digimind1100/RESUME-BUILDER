import React, { useEffect, useMemo, useState } from "react";
import "./JobSearchLab.css";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  import.meta.env.VITE_API_URL ||
  "https://resume-builder-backend-356910813882.europe-west1.run.app";

const GLOBAL_COUNTRIES = [
  { code: "us", name: "United States", flag: "🇺🇸" },
  { code: "gb", name: "United Kingdom", flag: "🇬🇧" },
  { code: "au", name: "Australia", flag: "🇦🇺" },
  { code: "ca", name: "Canada", flag: "🇨🇦" },
  { code: "in", name: "India", flag: "🇮🇳" },
  { code: "de", name: "Germany", flag: "🇩🇪" },
  { code: "fr", name: "France", flag: "🇫🇷" },
  { code: "es", name: "Spain", flag: "🇪🇸" },
  { code: "it", name: "Italy", flag: "🇮🇹" },
  { code: "nl", name: "Netherlands", flag: "🇳🇱" },
  { code: "nz", name: "New Zealand", flag: "🇳🇿" },
  { code: "sg", name: "Singapore", flag: "🇸🇬" },
  { code: "za", name: "South Africa", flag: "🇿🇦" },
  { code: "br", name: "Brazil", flag: "🇧🇷" },
  { code: "mx", name: "Mexico", flag: "🇲🇽" },
  { code: "pl", name: "Poland", flag: "🇵🇱" },
  { code: "at", name: "Austria", flag: "🇦🇹" },
  { code: "be", name: "Belgium", flag: "🇧🇪" },
  { code: "ch", name: "Switzerland", flag: "🇨🇭" },
];

const PAKISTAN_LOCATIONS = [
  "All Pakistan",
  "Karachi",
  "Lahore",
  "Islamabad",
  "Rawalpindi",
  "Faisalabad",
  "Multan",
  "Peshawar",
  "Quetta",
  "Hyderabad",
  "Remote",
];

const JOB_TYPES = ["All Types", "Full Time", "Part Time", "Contract"];

const STORAGE_KEY = "resumebuilder_saved_jobs";

function cleanText(value) {
  if (value === null || value === undefined) return "";

  return String(value)
    .replace(/&nbsp;/gi, " ")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/\r/g, "")
    .replace(/[ \t]+/g, " ")
    .replace(/\n\s*\n+/g, "\n\n")
    .trim();
}

function formatSalary(job) {
  if (!job) return "";

  if (typeof job.salary === "string") {
    return cleanText(job.salary);
  }

  if (job.salary && typeof job.salary === "object") {
    if (job.salary.display) return cleanText(job.salary.display);

    const min =
      job.salary.min ??
      job.salary.salary_min ??
      job.salary_min ??
      null;

    const max =
      job.salary.max ??
      job.salary.salary_max ??
      job.salary_max ??
      null;

    if (min || max) {
      const formatNumber = (number) => {
        const numeric = Number(number);

        if (Number.isNaN(numeric)) return String(number);

        return numeric.toLocaleString();
      };

      if (min && max) {
        return `${formatNumber(min)} - ${formatNumber(max)}`;
      }

      if (min) {
        return `From ${formatNumber(min)}`;
      }

      if (max) {
        return `Up to ${formatNumber(max)}`;
      }
    }
  }

  const salaryMin = job.salary_min;
  const salaryMax = job.salary_max;

  if (salaryMin || salaryMax) {
    const formatNumber = (number) => {
      const numeric = Number(number);

      if (Number.isNaN(numeric)) return String(number);

      return numeric.toLocaleString();
    };

    if (salaryMin && salaryMax) {
      return `${formatNumber(salaryMin)} - ${formatNumber(salaryMax)}`;
    }

    if (salaryMin) {
      return `From ${formatNumber(salaryMin)}`;
    }

    if (salaryMax) {
      return `Up to ${formatNumber(salaryMax)}`;
    }
  }

  return "";
}

function formatDate(dateValue) {
  if (!dateValue) return "";

  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) {
    return cleanText(dateValue);
  }

  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function relativeDate(dateValue) {
  if (!dateValue) return "";

  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  const now = new Date();
  const diffMs = now.getTime() - date.getTime();

  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    return formatDate(dateValue);
  }

  if (diffDays === 0) {
    return "Today";
  }

  if (diffDays === 1) {
    return "1 day ago";
  }

  if (diffDays < 30) {
    return `${diffDays} days ago`;
  }

  return formatDate(dateValue);
}

function normalizeJob(job, provider, country) {
  const company =
    typeof job.company === "string"
      ? job.company
      : job.company?.display_name || job.company?.name || "Company not specified";

  const location =
    typeof job.location === "string"
      ? job.location
      : job.location?.display_name ||
        job.location?.name ||
        "Location not specified";

  const title = cleanText(job.title || "Untitled Job");

  const description = cleanText(
    job.description ||
      job.snippet ||
      job.content ||
      "No job description is available."
  );

  const source =
    cleanText(job.source || job.source_name || "") ||
    (provider === "jooble" ? "Jooble" : "Adzuna");

  const sourceUrl =
    job.source_url ||
    job.link ||
    job.redirect_url ||
    job.url ||
    "";

  const updatedAt =
    job.updated_at ||
    job.updated ||
    job.created ||
    job.created_at ||
    null;

  const jobType =
    cleanText(
      job.job_type ||
        job.type ||
        job.contract_type ||
        job.employment_type ||
        ""
    ) || "";

  return {
    id: `${provider}-${job.id || sourceUrl || `${title}-${company}-${location}`}`,
    provider,
    country,
    title,
    company,
    location,
    description,
    salary: formatSalary(job),
    jobType,
    source,
    sourceUrl,
    updatedAt,
    posted: relativeDate(updatedAt),
    postedFull: formatDate(updatedAt),
    category: cleanText(
      job.category?.label ||
        job.category ||
        ""
    ),
  };
}

function JobSearchLab() {
  const [market, setMarket] = useState("pk");

  const [query, setQuery] = useState("React Developer");

  const [location, setLocation] = useState("Karachi");

  const [globalCountry, setGlobalCountry] = useState("us");

  const [jobs, setJobs] = useState([]);

  const [selectedJob, setSelectedJob] = useState(null);

  const [savedJobs, setSavedJobs] = useState([]);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [hasSearched, setHasSearched] = useState(false);

  const [page, setPage] = useState(1);

  const [totalCount, setTotalCount] = useState(0);

  const [hasMore, setHasMore] = useState(true);

  const [showProfile, setShowProfile] = useState(false);

  const [jobType, setJobType] = useState("All Types");

  const [sortBy, setSortBy] = useState("Best Match");

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);

      if (stored) {
        setSavedJobs(JSON.parse(stored));
      }
    } catch (storageError) {
      console.warn("Unable to load saved jobs:", storageError);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedJobs));
    } catch (storageError) {
      console.warn("Unable to save jobs:", storageError);
    }
  }, [savedJobs]);

  const selectedCountry = useMemo(
    () =>
      GLOBAL_COUNTRIES.find(
        (country) => country.code === globalCountry
      ),
    [globalCountry]
  );

  const providerName = market === "pk" ? "Jooble" : "Adzuna";

  const marketLabel =
    market === "pk"
      ? "Pakistan"
      : selectedCountry?.name || "Global";

  const searchJobs = async ({
    requestedPage = 1,
    append = false,
  } = {}) => {
    setLoading(true);
    setError("");

    try {
      const country = market === "pk" ? "pk" : globalCountry;

      const searchLocation =
        market === "pk"
          ? location === "All Pakistan"
            ? ""
            : location
          : location.trim();

      const params = new URLSearchParams();

      params.set("query", query.trim() || "Software Engineer");
      params.set("location", searchLocation);
      params.set("country", country);
      params.set("page", requestedPage);
      params.set("results_per_page", "20");

      const url = `${API_BASE_URL}/api/jobs/search?${params.toString()}`;

      console.log("🔎 Job search:", {
        market,
        provider: providerName,
        query: query.trim(),
        location: searchLocation,
        country,
        page: requestedPage,
      });

      const response = await fetch(url);

      const contentType =
        response.headers.get("content-type") || "";

      if (!contentType.includes("application/json")) {
        const text = await response.text();

        console.error(
          "❌ Job API returned non-JSON response:",
          text.slice(0, 500)
        );

        throw new Error(
          "The job server returned an invalid response. Please try again."
        );
      }

      const data = await response.json();

      if (!response.ok || data.success === false) {
        throw new Error(
          data.message ||
            `Job search failed with status ${response.status}.`
        );
      }

      const rawResults = Array.isArray(data.results)
        ? data.results
        : [];

      const normalizedJobs = rawResults.map((job) =>
        normalizeJob(
          job,
          data.provider || providerName.toLowerCase(),
          country
        )
      );

      setJobs((current) =>
        append ? [...current, ...normalizedJobs] : normalizedJobs
      );

      setTotalCount(
        Number(data.count ?? data.totalCount ?? normalizedJobs.length) || 0
      );

      setPage(requestedPage);

      const currentResultCount = append
        ? jobs.length + normalizedJobs.length
        : normalizedJobs.length;

      const total =
        Number(data.count ?? data.totalCount ?? 0) || 0;

      setHasMore(
        normalizedJobs.length === 20 &&
          (total === 0 || currentResultCount < total)
      );

      setHasSearched(true);
    } catch (searchError) {
      console.error("Job search error:", searchError);

      if (!append) {
        setJobs([]);
      }

      setError(
        searchError.message ||
          "Unable to load jobs. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    searchJobs({
      requestedPage: 1,
      append: false,
    });

    // We intentionally only want the initial load here.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = (event) => {
    if (event) {
      event.preventDefault();
    }

    setPage(1);
    setJobs([]);
    setHasMore(true);

    searchJobs({
      requestedPage: 1,
      append: false,
    });
  };

  const handleMarketChange = (newMarket) => {
    setMarket(newMarket);

    setPage(1);
    setJobs([]);
    setError("");
    setHasMore(true);
    setHasSearched(false);

    if (newMarket === "pk") {
      setLocation("Karachi");

      setTimeout(() => {
        searchJobs({
          requestedPage: 1,
          append: false,
        });
      }, 0);
    } else {
      setLocation("");
    }
  };

  const handleGlobalCountryChange = (newCountry) => {
    setGlobalCountry(newCountry);

    setPage(1);
    setJobs([]);
    setError("");
    setHasMore(true);
    setHasSearched(false);
  };

  const loadMore = () => {
    if (loading || !hasMore) return;

    searchJobs({
      requestedPage: page + 1,
      append: true,
    });
  };

  const toggleSave = (job) => {
    setSavedJobs((current) => {
      const exists = current.some(
        (savedJob) => savedJob.id === job.id
      );

      if (exists) {
        return current.filter(
          (savedJob) => savedJob.id !== job.id
        );
      }

      return [...current, job];
    });
  };

  const isSaved = (jobId) =>
    savedJobs.some((job) => job.id === jobId);

  const sortedJobs = useMemo(() => {
    const result = [...jobs];

    if (sortBy === "Most Recent") {
      result.sort((a, b) => {
        const dateA = a.updatedAt
          ? new Date(a.updatedAt).getTime()
          : 0;

        const dateB = b.updatedAt
          ? new Date(b.updatedAt).getTime()
          : 0;

        return dateB - dateA;
      });
    }

    if (sortBy === "Highest Salary") {
      result.sort((a, b) => {
        const getSalaryNumber = (salary) => {
          if (!salary) return 0;

          const numbers = String(salary)
            .replace(/,/g, "")
            .match(/\d+(\.\d+)?/g);

          if (!numbers || numbers.length === 0) return 0;

          return Number(numbers[numbers.length - 1]);
        };

        return (
          getSalaryNumber(b.salary) -
          getSalaryNumber(a.salary)
        );
      });
    }

    return result;
  }, [jobs, sortBy]);

  const filteredJobs = useMemo(() => {
    if (jobType === "All Types") {
      return sortedJobs;
    }

    return sortedJobs.filter((job) => {
      const type = job.jobType.toLowerCase();

      if (jobType === "Full Time") {
        return (
          type.includes("full") ||
          type.includes("full-time") ||
          type.includes("permanent")
        );
      }

      if (jobType === "Part Time") {
        return type.includes("part");
      }

      if (jobType === "Contract") {
        return (
          type.includes("contract") ||
          type.includes("temporary")
        );
      }

      return true;
    });
  }, [sortedJobs, jobType]);

  const clearFilters = () => {
    setJobType("All Types");
    setSortBy("Best Match");
  };

  const handleApply = (job) => {
    if (!job.sourceUrl) {
      alert("The application link is not available for this job.");
      return;
    }

    window.open(
      job.sourceUrl,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="job-lab">
      {/* Header */}
      <header className="job-lab-header">
        <div className="job-lab-logo">
          <span className="job-lab-logo-mark">RB</span>

          <div>
            <strong>ResumeBuilder</strong>
            <span>Job Search</span>
          </div>
        </div>

        <div className="job-lab-header-right">
          <span className="lab-badge">PRIVATE LAB</span>

          <button
            className="profile-button"
            onClick={() => setShowProfile(true)}
          >
            My Job Profile
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="job-hero">
        <div className="job-hero-content">
          <span className="hero-label">
            FIND YOUR NEXT OPPORTUNITY
          </span>

          <h1>
            Find jobs that match
            <span> your career.</span>
          </h1>

          <p>
            Search opportunities in Pakistan or explore jobs
            from around the world.
          </p>

          {/* Market selector */}
          <div className="market-selector">
            <button
              type="button"
              className={`market-option ${
                market === "pk" ? "active" : ""
              }`}
              onClick={() => handleMarketChange("pk")}
            >
              <span className="market-flag">🇵🇰</span>

              <span>
                <strong>Pakistan</strong>
                <small>Jobs in Pakistan</small>
              </span>
            </button>

            <button
              type="button"
              className={`market-option ${
                market === "global" ? "active" : ""
              }`}
              onClick={() => {
                setMarket("global");
                setPage(1);
                setJobs([]);
                setError("");
                setHasMore(true);
                setHasSearched(false);
              }}
            >
              <span className="market-flag">🌎</span>

              <span>
                <strong>Global</strong>
                <small>Jobs worldwide</small>
              </span>
            </button>
          </div>

          {/* Search form */}
          <form
            className="job-search-box"
            onSubmit={handleSearch}
          >
            <div className="search-field search-keyword">
              <span className="search-icon">⌕</span>

              <input
                type="text"
                placeholder="Job title, skills or company"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            {market === "pk" ? (
              <div className="search-field">
                <span className="search-icon">⌖</span>

                <select
                  value={location}
                  onChange={(e) =>
                    setLocation(e.target.value)
                  }
                >
                  {PAKISTAN_LOCATIONS.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </div>
            ) : (
              <div className="search-field">
                <span className="search-icon">🌎</span>

                <select
                  value={globalCountry}
                  onChange={(e) =>
                    handleGlobalCountryChange(
                      e.target.value
                    )
                  }
                >
                  {GLOBAL_COUNTRIES.map((country) => (
                    <option
                      key={country.code}
                      value={country.code}
                    >
                      {country.flag} {country.name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <button
              className="search-button"
              type="submit"
              disabled={loading}
            >
              {loading ? "Searching..." : "Search Jobs"}
            </button>
          </form>

          {/* Global location input */}
          {market === "global" && (
            <div className="global-location-field">
              <span>⌖</span>

              <input
                type="text"
                placeholder="Optional: city, state or region, e.g. New York"
                value={location}
                onChange={(e) =>
                  setLocation(e.target.value)
                }
              />

              <span className="global-location-hint">
                Leave blank to search across{" "}
                {selectedCountry?.name || "the selected country"}
              </span>
            </div>
          )}

          <div className="provider-note">
            Searching {marketLabel} jobs through{" "}
            <strong>{providerName}</strong>
          </div>
        </div>
      </section>

      {/* Resume connection */}
      <section className="resume-match-banner">
        <div className="resume-match-icon">✓</div>

        <div className="resume-match-content">
          <strong>Your resume is ready</strong>

          <span>
            Your ResumeBuilder profile can later be used
            to match your skills and experience with
            relevant jobs.
          </span>
        </div>

        <button onClick={() => setShowProfile(true)}>
          View My Job Profile
        </button>
      </section>

      {/* Main content */}
      <main className="job-main">
        <div className="job-results-header">
          <div>
            <span className="results-label">
              {market === "pk"
                ? "PAKISTAN JOB OPPORTUNITIES"
                : "GLOBAL JOB OPPORTUNITIES"}
            </span>

            <h2>
              {loading && jobs.length === 0
                ? "Searching jobs..."
                : totalCount > 0
                ? `${totalCount.toLocaleString()} jobs found`
                : `${filteredJobs.length} jobs found`}
            </h2>

            <small className="results-provider">
              Powered by {providerName}
            </small>
          </div>

          <select
            className="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option>Best Match</option>
            <option>Most Recent</option>
            <option>Highest Salary</option>
          </select>
        </div>

        <div className="job-layout">
          {/* Filters */}
          <aside className="job-filters">
            <div className="filter-header">
              <strong>Filters</strong>

              <button onClick={clearFilters}>
                Clear
              </button>
            </div>

            <div className="filter-group">
              <label>Market</label>

              <div className="market-filter">
                <button
                  type="button"
                  className={
                    market === "pk" ? "active" : ""
                  }
                  onClick={() =>
                    handleMarketChange("pk")
                  }
                >
                  🇵🇰 Pakistan
                </button>

                <button
                  type="button"
                  className={
                    market === "global" ? "active" : ""
                  }
                  onClick={() => {
                    setMarket("global");
                    setPage(1);
                    setJobs([]);
                    setError("");
                    setHasMore(true);
                    setHasSearched(false);
                  }}
                >
                  🌎 Global
                </button>
              </div>
            </div>

            {market === "pk" && (
              <div className="filter-group">
                <label>Location</label>

                {PAKISTAN_LOCATIONS.slice(1).map(
                  (item) => (
                    <label
                      className="check-row"
                      key={item}
                    >
                      <input
                        type="checkbox"
                        checked={location === item}
                        onChange={() =>
                          setLocation(
                            location === item
                              ? "All Pakistan"
                              : item
                          )
                        }
                      />

                      <span>{item}</span>
                    </label>
                  )
                )}
              </div>
            )}

            {market === "global" && (
              <div className="filter-group">
                <label>Country</label>

                <select
                  className="filter-select"
                  value={globalCountry}
                  onChange={(e) =>
                    handleGlobalCountryChange(
                      e.target.value
                    )
                  }
                >
                  {GLOBAL_COUNTRIES.map((country) => (
                    <option
                      key={country.code}
                      value={country.code}
                    >
                      {country.flag} {country.name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="filter-group">
              <label>Job Type</label>

              {JOB_TYPES.slice(1).map((item) => (
                <label
                  className="check-row"
                  key={item}
                >
                  <input
                    type="checkbox"
                    checked={jobType === item}
                    onChange={() =>
                      setJobType(
                        jobType === item
                          ? "All Types"
                          : item
                      )
                    }
                  />

                  <span>{item}</span>
                </label>
              ))}
            </div>

            <div className="profile-card">
              <div className="profile-card-icon">
                ✦
              </div>

              <h3>Get better matches</h3>

              <p>
                Complete your job profile so ResumeBuilder
                can eventually recommend opportunities
                specifically for you.
              </p>

              <button
                onClick={() => setShowProfile(true)}
              >
                Complete Profile
              </button>
            </div>
          </aside>

          {/* Job list */}
          <section className="job-list">
            {/* Error */}
            {error && (
              <div className="job-error">
                <div className="job-error-icon">
                  !
                </div>

                <h3>Unable to load jobs</h3>

                <p>{error}</p>

                <button
                  className="primary-button"
                  onClick={() =>
                    searchJobs({
                      requestedPage: 1,
                      append: false,
                    })
                  }
                >
                  Try Again
                </button>
              </div>
            )}

            {/* Loading skeleton */}
            {loading && jobs.length === 0 && !error && (
              <>
                {[1, 2, 3].map((item) => (
                  <div
                    className="job-card job-skeleton"
                    key={item}
                  >
                    <div className="skeleton-line skeleton-title" />
                    <div className="skeleton-line skeleton-company" />
                    <div className="skeleton-line skeleton-meta" />
                    <div className="skeleton-line skeleton-description" />
                    <div className="skeleton-line skeleton-description short" />
                  </div>
                ))}
              </>
            )}

            {/* Empty state */}
            {!loading &&
              !error &&
              hasSearched &&
              filteredJobs.length === 0 && (
                <div className="no-results">
                  <div>⌕</div>

                  <h3>No jobs found</h3>

                  <p>
                    Try changing your search, location,
                    country or filters.
                  </p>

                  <button
                    className="secondary-button"
                    onClick={() => {
                      setQuery("Software Engineer");
                      setJobType("All Types");
                      setLocation(
                        market === "pk"
                          ? "Karachi"
                          : ""
                      );

                      setTimeout(() => {
                        searchJobs({
                          requestedPage: 1,
                          append: false,
                        });
                      }, 0);
                    }}
                  >
                    Try Another Search
                  </button>
                </div>
              )}

            {/* Jobs */}
            {!error &&
              filteredJobs.map((job) => (
                <article
                  className="job-card"
                  key={job.id}
                >
                  <div className="job-card-top">
                    <div className="company-logo">
                      {job.company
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
                        {job.company}
                      </div>
                    </div>

                    <button
                      className={`save-button ${
                        isSaved(job.id)
                          ? "saved"
                          : ""
                      }`}
                      onClick={() =>
                        toggleSave(job)
                      }
                      title={
                        isSaved(job.id)
                          ? "Remove saved job"
                          : "Save job"
                      }
                    >
                      {isSaved(job.id)
                        ? "♥"
                        : "♡"}
                    </button>
                  </div>

                  <div className="job-meta">
                    <span>
                      ⌖ {job.location}
                    </span>

                    {job.jobType && (
                      <span>
                        ◷ {job.jobType}
                      </span>
                    )}

                    {job.posted && (
                      <span>
                        ◷ {job.posted}
                      </span>
                    )}
                  </div>

                  {job.salary && (
                    <div className="job-salary">
                      {job.salary}
                    </div>
                  )}

                  <div className="job-description-preview">
                    {job.description.length > 300
                      ? `${job.description.slice(
                          0,
                          300
                        )}...`
                      : job.description}
                  </div>

                  <div className="job-card-bottom">
                    <div className="job-source">
                      <strong>
                        Source
                      </strong>

                      <small>
                        {job.source}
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
                          handleApply(job)
                        }
                        disabled={!job.sourceUrl}
                      >
                        View / Apply
                      </button>
                    </div>
                  </div>

                  <div className="job-footer">
                    <div className="job-provider">
                      <span>
                        {job.provider ===
                        "jooble"
                          ? "Jooble"
                          : "Adzuna"}
                      </span>

                      {job.postedFull && (
                        <span>
                          Posted{" "}
                          {job.postedFull}
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              ))}

            {/* Load More */}
            {!error &&
              filteredJobs.length > 0 &&
              hasMore && (
                <div className="load-more-container">
                  <button
                    className="secondary-button load-more-button"
                    onClick={loadMore}
                    disabled={loading}
                  >
                    {loading
                      ? "Loading..."
                      : "Load More Jobs"}
                  </button>
                </div>
              )}

            {!error &&
              filteredJobs.length > 0 &&
              !hasMore && (
                <div className="end-results">
                  You've reached the end of the
                  available results.
                </div>
              )}
          </section>
        </div>
      </main>

      {/* Job Details Modal */}
      {selectedJob && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedJob(null)}
        >
          <div
            className="job-modal"
            onClick={(e) =>
              e.stopPropagation()
            }
          >
            <button
              className="modal-close"
              onClick={() =>
                setSelectedJob(null)
              }
            >
              ×
            </button>

            <div className="modal-company-logo">
              {selectedJob.company
                .charAt(0)
                .toUpperCase()}
            </div>

            {selectedJob.category && (
              <span className="modal-label">
                {selectedJob.category}
              </span>
            )}

            <h2>{selectedJob.title}</h2>

            <h3>{selectedJob.company}</h3>

            <div className="modal-meta">
              <span>
                ⌖ {selectedJob.location}
              </span>

              {selectedJob.jobType && (
                <span>
                  ◷ {selectedJob.jobType}
                </span>
              )}

              {selectedJob.postedFull && (
                <span>
                  ◷ {selectedJob.postedFull}
                </span>
              )}
            </div>

            <div className="modal-source">
              <span>Job source</span>

              <strong>
                {selectedJob.source}
              </strong>
            </div>

            {selectedJob.salary && (
              <div className="modal-section">
                <h4>Salary</h4>

                <p>
                  {selectedJob.salary}
                </p>
              </div>
            )}

            <div className="modal-section">
              <h4>About this job</h4>

              <p className="job-description-full">
                {selectedJob.description}
              </p>
            </div>

            <div className="modal-actions">
              <button
                className="secondary-button"
                onClick={() =>
                  toggleSave(selectedJob)
                }
              >
                {isSaved(selectedJob.id)
                  ? "♥ Saved"
                  : "♡ Save Job"}
              </button>

              <button
                className="primary-button large"
                onClick={() =>
                  handleApply(selectedJob)
                }
                disabled={!selectedJob.sourceUrl}
              >
                View / Apply
              </button>
            </div>

            <p className="modal-apply-note">
              You will be redirected to the original
              job listing to continue the application.
            </p>
          </div>
        </div>
      )}

      {/* Profile Modal */}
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
              Your ResumeBuilder profile will
              eventually connect directly with our
              job matching system.
            </p>

            <div className="profile-preview">
              <div>
                <span>Target Role</span>
                <strong>
                  Full Stack Developer
                </strong>
              </div>

              <div>
                <span>Experience</span>
                <strong>3 Years</strong>
              </div>

              <div>
                <span>Location</span>
                <strong>
                  Karachi / Remote
                </strong>
              </div>

              <div>
                <span>Skills</span>
                <strong>
                  React, Node.js, MongoDB
                </strong>
              </div>
            </div>

            <div className="profile-coming">
              <span>✦</span>

              <div>
                <strong>
                  Coming in the next stage
                </strong>

                <p>
                  Your actual ResumeBuilder
                  resume will be analyzed and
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