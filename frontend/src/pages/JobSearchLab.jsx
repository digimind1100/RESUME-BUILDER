import React, { useMemo, useState } from "react";
import "./JobSearchLab.css";

const demoJobs = [
  {
    id: 1,
    title: "React Developer",
    company: "TechNova Solutions",
    location: "Karachi, Pakistan",
    type: "Full Time",
    experience: "2-4 Years",
    salary: "Rs. 150,000 - 220,000",
    category: "Software Development",
    posted: "2 days ago",
    match: 94,
    skills: ["React", "JavaScript", "Node.js", "Git"],
    description:
      "We are looking for a React Developer to build modern web applications and work with our product development team.",
  },
  {
    id: 2,
    title: "Full Stack Developer",
    company: "DigitalEdge Technologies",
    location: "Lahore, Pakistan",
    type: "Full Time",
    experience: "3-5 Years",
    salary: "Rs. 180,000 - 280,000",
    category: "Software Development",
    posted: "1 day ago",
    match: 91,
    skills: ["React", "Node.js", "MongoDB", "Express"],
    description:
      "Join our engineering team to develop scalable full-stack web applications using modern JavaScript technologies.",
  },
  {
    id: 3,
    title: "SEO Specialist",
    company: "GrowthLabs",
    location: "Remote",
    type: "Full Time",
    experience: "2-4 Years",
    salary: "Rs. 100,000 - 180,000",
    category: "Marketing",
    posted: "3 days ago",
    match: 87,
    skills: ["SEO", "Semrush", "Google Search Console", "Content"],
    description:
      "We are looking for an SEO specialist to manage technical SEO, content strategy, keyword research and backlink campaigns.",
  },
  {
    id: 4,
    title: "Frontend Developer",
    company: "WebCraft Pakistan",
    location: "Islamabad, Pakistan",
    type: "Full Time",
    experience: "1-3 Years",
    salary: "Rs. 100,000 - 160,000",
    category: "Software Development",
    posted: "4 days ago",
    match: 89,
    skills: ["React", "HTML", "CSS", "JavaScript"],
    description:
      "Build responsive and accessible user interfaces for our growing portfolio of web applications.",
  },
  {
    id: 5,
    title: "UI/UX Designer",
    company: "Creative Pixel",
    location: "Karachi, Pakistan",
    type: "Full Time",
    experience: "2-4 Years",
    salary: "Rs. 90,000 - 160,000",
    category: "Design",
    posted: "5 days ago",
    match: 78,
    skills: ["Figma", "UI Design", "UX Research", "Prototyping"],
    description:
      "Design intuitive digital experiences for web and mobile products while working closely with developers.",
  },
  {
    id: 6,
    title: "Digital Marketing Executive",
    company: "MarketPro",
    location: "Lahore, Pakistan",
    type: "Full Time",
    experience: "1-3 Years",
    salary: "Rs. 70,000 - 120,000",
    category: "Marketing",
    posted: "1 day ago",
    match: 74,
    skills: ["Digital Marketing", "SEO", "Google Ads", "Social Media"],
    description:
      "Help manage digital marketing campaigns, SEO initiatives, social media and online advertising.",
  },
  {
    id: 7,
    title: "Node.js Backend Developer",
    company: "CloudStack",
    location: "Remote",
    type: "Full Time",
    experience: "3-5 Years",
    salary: "Rs. 160,000 - 250,000",
    category: "Software Development",
    posted: "2 days ago",
    match: 86,
    skills: ["Node.js", "Express", "MongoDB", "REST API"],
    description:
      "Develop secure and scalable backend services and APIs for our cloud-based applications.",
  },
  {
    id: 8,
    title: "Data Analyst",
    company: "Insight Analytics",
    location: "Islamabad, Pakistan",
    type: "Full Time",
    experience: "2-4 Years",
    salary: "Rs. 120,000 - 200,000",
    category: "Data",
    posted: "6 days ago",
    match: 71,
    skills: ["Excel", "SQL", "Power BI", "Python"],
    description:
      "Analyze business data and create reports and dashboards that support important business decisions.",
  },
  {
    id: 9,
    title: "Primary School Teacher",
    company: "Future Academy",
    location: "Karachi, Pakistan",
    type: "Full Time",
    experience: "1-3 Years",
    salary: "Rs. 50,000 - 90,000",
    category: "Education",
    posted: "2 days ago",
    match: 69,
    skills: ["Teaching", "Lesson Planning", "Classroom Management"],
    description:
      "We are seeking an enthusiastic teacher to create engaging learning experiences for primary school students.",
  },
  {
    id: 10,
    title: "Accountant",
    company: "Prime Business Group",
    location: "Rawalpindi, Pakistan",
    type: "Full Time",
    experience: "2-5 Years",
    salary: "Rs. 80,000 - 140,000",
    category: "Finance",
    posted: "3 days ago",
    match: 65,
    skills: ["Accounting", "Excel", "QuickBooks", "Tax"],
    description:
      "Manage financial records, reconciliations, reporting and day-to-day accounting activities.",
  },
];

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

function JobSearchLab() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("All Locations");
  const [category, setCategory] = useState("All Categories");
  const [jobType, setJobType] = useState("All Types");
  const [selectedJob, setSelectedJob] = useState(null);
  const [savedJobs, setSavedJobs] = useState([]);
  const [showProfile, setShowProfile] = useState(false);

  const filteredJobs = useMemo(() => {
    return demoJobs.filter((job) => {
      const searchText = search.toLowerCase().trim();

      const matchesSearch =
        !searchText ||
        job.title.toLowerCase().includes(searchText) ||
        job.company.toLowerCase().includes(searchText) ||
        job.skills.some((skill) =>
          skill.toLowerCase().includes(searchText)
        );

      const matchesLocation =
        location === "All Locations" ||
        job.location.toLowerCase().includes(location.toLowerCase());

      const matchesCategory =
        category === "All Categories" || job.category === category;

      const matchesType =
        jobType === "All Types" || job.type === jobType;

      return (
        matchesSearch &&
        matchesLocation &&
        matchesCategory &&
        matchesType
      );
    });
  }, [search, location, category, jobType]);

  const toggleSave = (jobId) => {
    setSavedJobs((current) =>
      current.includes(jobId)
        ? current.filter((id) => id !== jobId)
        : [...current, jobId]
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
          <span className="hero-label">FIND YOUR NEXT OPPORTUNITY</span>

          <h1>
            Find jobs that match
            <span> your resume.</span>
          </h1>

          <p>
            Search thousands of opportunities and discover jobs that fit your
            skills, experience and career goals.
          </p>

          <div className="job-search-box">
            <div className="search-field search-keyword">
              <span className="search-icon">⌕</span>

              <input
                type="text"
                placeholder="Job title, skills or company"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="search-field">
              <span className="search-icon">⌖</span>

              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              >
                {locations.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </div>

            <button className="search-button">Search Jobs</button>
          </div>
        </div>
      </section>

      {/* Resume connection */}
      <section className="resume-match-banner">
        <div className="resume-match-icon">✓</div>

        <div className="resume-match-content">
          <strong>Your resume is ready</strong>

          <span>
            Based on your current resume, we can show you jobs that match your
            skills and experience.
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
            <span className="results-label">JOB OPPORTUNITIES</span>

            <h2>
              {filteredJobs.length} jobs found
            </h2>
          </div>

          <select className="sort-select">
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

              <button
                onClick={() => {
                  setSearch("");
                  setLocation("All Locations");
                  setCategory("All Categories");
                  setJobType("All Types");
                }}
              >
                Clear
              </button>
            </div>

            <div className="filter-group">
              <label>Location</label>

              {locations.slice(1).map((item) => (
                <label className="check-row" key={item}>
                  <input
                    type="checkbox"
                    checked={location === item}
                    onChange={() =>
                      setLocation(location === item ? "All Locations" : item)
                    }
                  />

                  <span>{item}</span>
                </label>
              ))}
            </div>

            <div className="filter-group">
              <label>Job Type</label>

              {["Full Time", "Part Time", "Contract"].map((item) => (
                <label className="check-row" key={item}>
                  <input
                    type="checkbox"
                    checked={jobType === item}
                    onChange={() =>
                      setJobType(jobType === item ? "All Types" : item)
                    }
                  />

                  <span>{item}</span>
                </label>
              ))}
            </div>

            <div className="filter-group">
              <label>Category</label>

              <select
                className="filter-select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {categories.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </div>

            <div className="profile-card">
              <div className="profile-card-icon">✦</div>

              <h3>Get better matches</h3>

              <p>
                Complete your job profile so we can recommend opportunities
                specifically for you.
              </p>

              <button onClick={() => setShowProfile(true)}>
                Complete Profile
              </button>
            </div>
          </aside>

          {/* Job list */}
          <section className="job-list">
            {filteredJobs.length === 0 ? (
              <div className="no-results">
                <div>⌕</div>

                <h3>No jobs found</h3>

                <p>
                  Try changing your search or filters.
                </p>
              </div>
            ) : (
              filteredJobs.map((job) => (
                <article className="job-card" key={job.id}>
                  <div className="job-card-top">
                    <div className="company-logo">
                      {job.company.charAt(0)}
                    </div>

                    <div className="job-title-area">
                      <button
                        className="job-title"
                        onClick={() => setSelectedJob(job)}
                      >
                        {job.title}
                      </button>

                      <div className="company-name">
                        {job.company}
                      </div>
                    </div>

                    <button
                      className={`save-button ${
                        savedJobs.includes(job.id) ? "saved" : ""
                      }`}
                      onClick={() => toggleSave(job.id)}
                      title="Save job"
                    >
                      {savedJobs.includes(job.id) ? "♥" : "♡"}
                    </button>
                  </div>

                  <div className="job-meta">
                    <span>⌖ {job.location}</span>
                    <span>◷ {job.type}</span>
                    <span>▣ {job.experience}</span>
                  </div>

                  <div className="job-salary">
                    {job.salary}
                  </div>

                  <div className="job-card-bottom">
                    <div className="match-score">
                      <div
                        className="match-circle"
                        style={{
                          "--match": `${job.match}%`,
                        }}
                      >
                        <span>{job.match}%</span>
                      </div>

                      <div>
                        <strong>Resume Match</strong>
                        <small>Based on your profile</small>
                      </div>
                    </div>

                    <div className="job-actions">
                      <button
                        className="secondary-button"
                        onClick={() => setSelectedJob(job)}
                      >
                        View Job
                      </button>

                      <button
                        className="primary-button"
                        onClick={() => alert("Resume tailoring demo")}
                      >
                        Improve My Resume
                      </button>
                    </div>
                  </div>

                  <div className="job-footer">
                    <div className="skills">
                      {job.skills.map((skill) => (
                        <span key={skill}>{skill}</span>
                      ))}
                    </div>

                    <span className="posted">
                      {job.posted}
                    </span>
                  </div>
                </article>
              ))
            )}
          </section>
        </div>
      </main>

      {/* Job modal */}
      {selectedJob && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedJob(null)}
        >
          <div
            className="job-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedJob(null)}
            >
              ×
            </button>

            <div className="modal-company-logo">
              {selectedJob.company.charAt(0)}
            </div>

            <span className="modal-label">
              {selectedJob.category}
            </span>

            <h2>{selectedJob.title}</h2>

            <h3>{selectedJob.company}</h3>

            <div className="modal-meta">
              <span>⌖ {selectedJob.location}</span>
              <span>◷ {selectedJob.type}</span>
              <span>▣ {selectedJob.experience}</span>
            </div>

            <div className="modal-match">
              <strong>{selectedJob.match}%</strong>

              <div>
                <span>Resume Match</span>
                <small>
                  Your profile is a strong match for this position.
                </small>
              </div>
            </div>

            <div className="modal-section">
              <h4>Salary</h4>
              <p>{selectedJob.salary}</p>
            </div>

            <div className="modal-section">
              <h4>About this job</h4>
              <p>{selectedJob.description}</p>
            </div>

            <div className="modal-section">
              <h4>Required skills</h4>

              <div className="modal-skills">
                {selectedJob.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>

            <div className="modal-actions">
              <button
                className="secondary-button"
                onClick={() => toggleSave(selectedJob.id)}
              >
                {savedJobs.includes(selectedJob.id)
                  ? "Saved"
                  : "Save Job"}
              </button>

              <button
                className="primary-button large"
                onClick={() => alert("Resume tailoring demo")}
              >
                Tailor My Resume
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Profile modal */}
      {showProfile && (
        <div
          className="modal-overlay"
          onClick={() => setShowProfile(false)}
        >
          <div
            className="profile-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setShowProfile(false)}
            >
              ×
            </button>

            <span className="modal-label">
              YOUR JOB PROFILE
            </span>

            <h2>Find jobs made for you</h2>

            <p>
              This is where your ResumeBuilder profile will eventually connect
              directly with the job matching system.
            </p>

            <div className="profile-preview">
              <div>
                <span>Target Role</span>
                <strong>Full Stack Developer</strong>
              </div>

              <div>
                <span>Experience</span>
                <strong>3 Years</strong>
              </div>

              <div>
                <span>Location</span>
                <strong>Karachi / Remote</strong>
              </div>

              <div>
                <span>Skills</span>
                <strong>React, Node.js, MongoDB</strong>
              </div>
            </div>

            <div className="profile-coming">
              <span>✦</span>

              <div>
                <strong>Coming in the next stage</strong>

                <p>
                  Your actual ResumeBuilder resume will automatically be
                  analyzed and matched against available jobs.
                </p>
              </div>
            </div>

            <button
              className="primary-button full"
              onClick={() => setShowProfile(false)}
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