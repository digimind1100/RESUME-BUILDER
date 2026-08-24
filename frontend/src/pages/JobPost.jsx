import React, { useState } from "react";
import "./JobPost.css";

const categories = [
  "Software Development",
  "Design",
  "Marketing",
  "Sales",
  "Finance & Accounting",
  "Education",
  "Healthcare",
  "Engineering",
  "Customer Service",
  "Human Resources",
  "Operations",
  "Other",
];

const jobTypes = [
  "Full Time",
  "Part Time",
  "Contract",
  "Internship",
  "Temporary",
];

const workModes = ["On-site", "Hybrid", "Remote"];

const experienceLevels = [
  "Fresh / Entry Level",
  "1-2 Years",
  "2-4 Years",
  "4-7 Years",
  "7+ Years",
];

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "https://resume-builder-backend-356910813882.europe-west1.run.app";

function JobPost() {
  const [form, setForm] = useState({
    companyName: "",
    companyEmail: "",
    companyWebsite: "",

    jobTitle: "",
    category: "",
    jobType: "",
    workMode: "",
    location: "",
    experience: "",

    salaryMin: "",
    salaryMax: "",

    skills: "",
    description: "",
    responsibilities: "",
    qualifications: "",

    applicationMethod: "email",
    applicationEmail: "",
    applicationUrl: "",

    expiryDays: "30",
  });

  const [logoName, setLogoName] = useState("");

  const [submitted, setSubmitted] = useState(false);

  const [submitting, setSubmitting] = useState(false);

  const [error, setError] = useState("");

  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));

    if (error) {
      setError("");
    }
  };

  const handleLogoChange = (e) => {
    const file = e.target.files?.[0];

    if (file) {
      setLogoName(file.name);
    }
  };

  /*
  ========================================
  Convert multiline text into array
  ========================================
  */

  const textToArray = (value) => {
    if (!value) return [];

    return value
      .split("\n")
      .map((item) => item.replace(/^[•\-*]\s*/, "").trim())
      .filter(Boolean);
  };

  /*
  ========================================
  Convert comma-separated skills into array
  ========================================
  */

  const skillsToArray = (value) => {
    if (!value) return [];

    return value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  };

  /*
  ========================================
  Submit Job
  ========================================
  */

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccessMessage("");
    setSubmitted(false);

    /*
    ----------------------------------------
    Check authentication
    ----------------------------------------
    */

    const token =
      localStorage.getItem("token") ||
      localStorage.getItem("authToken") ||
      localStorage.getItem("accessToken");

    if (!token) {
      setError(
        "Please log in to your ResumeBuilder account before posting a job."
      );

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

      return;
    }

    /*
    ----------------------------------------
    Basic salary validation
    ----------------------------------------
    */

    if (
      form.salaryMin !== "" &&
      form.salaryMax !== "" &&
      Number(form.salaryMin) > Number(form.salaryMax)
    ) {
      setError("Minimum salary cannot be greater than maximum salary.");

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

      return;
    }

    /*
    ----------------------------------------
    Application validation
    ----------------------------------------
    */

    if (
      form.applicationMethod === "email" &&
      !form.applicationEmail.trim()
    ) {
      setError("Please provide the application email.");

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

      return;
    }

    if (
      form.applicationMethod === "url" &&
      !form.applicationUrl.trim()
    ) {
      setError("Please provide the application URL.");

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

      return;
    }

    setSubmitting(true);

    try {
      /*
      ----------------------------------------
      Calculate expiry date
      ----------------------------------------
      */

      const expiresAt = new Date();

      expiresAt.setDate(
        expiresAt.getDate() + Number(form.expiryDays || 30)
      );

      /*
      ----------------------------------------
      Prepare API payload
      ----------------------------------------
      */

      const payload = {
        companyName: form.companyName.trim(),

        companyEmail: form.companyEmail.trim(),

        companyWebsite: form.companyWebsite.trim(),

        /*
        Logo upload is not being sent yet.
        We currently keep the selected filename
        only in the frontend.
        */

        companyLogo: "",

        jobTitle: form.jobTitle.trim(),

        category: form.category,

        jobType: form.jobType,

        workMode: form.workMode,

        location: form.location.trim(),

        experience: form.experience,

        salaryMin:
          form.salaryMin === ""
            ? null
            : Number(form.salaryMin),

        salaryMax:
          form.salaryMax === ""
            ? null
            : Number(form.salaryMax),

        salaryCurrency: "PKR",

        description: form.description.trim(),

        responsibilities: textToArray(
          form.responsibilities
        ),

        qualifications: textToArray(
          form.qualifications
        ),

        skills: skillsToArray(form.skills),

        applicationEmail:
          form.applicationMethod === "email"
            ? form.applicationEmail.trim()
            : "",

        applicationUrl:
          form.applicationMethod === "url"
            ? form.applicationUrl.trim()
            : "",

        expiresAt: expiresAt.toISOString(),
      };

      /*
      ----------------------------------------
      API REQUEST
      ----------------------------------------
      */

      const response = await fetch(
        `${API_BASE_URL}/api/employer/jobs`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },

          body: JSON.stringify(payload),
        }
      );

      /*
      ----------------------------------------
      Try to parse JSON
      ----------------------------------------
      */

      let data;

      try {
        data = await response.json();
      } catch {
        throw new Error(
          "The server returned an invalid response."
        );
      }

      /*
      ----------------------------------------
      Handle API error
      ----------------------------------------
      */

      if (!response.ok || !data.success) {
        throw new Error(
          data.message ||
            "Unable to submit the job posting."
        );
      }

      /*
      ----------------------------------------
      Success
      ----------------------------------------
      */

      setSubmitted(true);

      setSuccessMessage(
        data.message ||
          "Your job has been submitted successfully and is awaiting admin approval."
      );

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } catch (err) {
      console.error("Job posting error:", err);

      setError(
        err.message ||
          "Something went wrong while submitting the job."
      );

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="job-post-page">
      <header className="job-post-header">
        <div className="job-post-header-inner">
          <a href="/" className="job-post-brand">
            <span className="job-post-brand-mark">
              RB
            </span>

            <span className="job-post-brand-text">
              <strong>ResumeBuilder</strong>
              <small>Pakistan</small>
            </span>
          </a>

          <div className="job-post-header-actions">
            <span className="employer-label">
              EMPLOYER
            </span>

            <a
              href="/job-search-lab"
              className="view-jobs-link"
            >
              Find Jobs
            </a>
          </div>
        </div>
      </header>

      <main className="job-post-main">
        <section className="job-post-hero">
          <div>
            <span className="job-post-eyebrow">
              EMPLOYER JOB POSTING
            </span>

            <h1>
              Find the right people for your team.
            </h1>

            <p>
              Post your vacancy on ResumeBuilder.pk and
              connect with job seekers across Pakistan.
            </p>
          </div>

          <div className="hero-stat">
            <span>01</span>
            <strong>Simple posting</strong>
            <small>
              Submit your job details for review.
            </small>
          </div>
        </section>

        {error && (
          <div
            className="job-post-notice job-post-error"
            role="alert"
          >
            <div className="notice-icon">!</div>

            <div>
              <strong>
                Unable to submit job
              </strong>

              <p>{error}</p>
            </div>

            <button
              type="button"
              onClick={() => setError("")}
            >
              Dismiss
            </button>
          </div>
        )}

        {submitted && (
          <div
            className="job-post-notice"
            role="status"
          >
            <div className="notice-icon">✓</div>

            <div>
              <strong>
                Job submitted successfully.
              </strong>

              <p>
                {successMessage}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setSubmitted(false)}
            >
              Dismiss
            </button>
          </div>
        )}

        <form
          className="job-post-form"
          onSubmit={handleSubmit}
        >
          <div className="job-post-grid">
            <div className="job-post-main-column">

              {/* ===========================
                  COMPANY INFORMATION
              =========================== */}

              <section className="form-card">
                <div className="form-card-heading">
                  <div className="section-number">
                    01
                  </div>

                  <div>
                    <span>
                      COMPANY INFORMATION
                    </span>

                    <h2>
                      Tell us about your company
                    </h2>
                  </div>
                </div>

                <div className="field-grid">
                  <div className="field field-full">
                    <label htmlFor="companyName">
                      Company Name{" "}
                      <span>*</span>
                    </label>

                    <input
                      id="companyName"
                      name="companyName"
                      value={form.companyName}
                      onChange={handleChange}
                      placeholder="e.g. ABC Technologies"
                      required
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="companyEmail">
                      Company Email{" "}
                      <span>*</span>
                    </label>

                    <input
                      id="companyEmail"
                      name="companyEmail"
                      type="email"
                      value={form.companyEmail}
                      onChange={handleChange}
                      placeholder="hr@company.com"
                      required
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="companyWebsite">
                      Company Website
                    </label>

                    <input
                      id="companyWebsite"
                      name="companyWebsite"
                      type="url"
                      value={form.companyWebsite}
                      onChange={handleChange}
                      placeholder="https://company.com"
                    />
                  </div>
                </div>

                <div className="logo-upload">
                  <div className="logo-upload-icon">
                    +
                  </div>

                  <div>
                    <strong>
                      Company Logo
                    </strong>

                    <p>
                      Optional. Upload your company
                      logo to make the listing more
                      recognizable.
                    </p>

                    {logoName && (
                      <small>
                        Selected: {logoName}
                      </small>
                    )}
                  </div>

                  <label className="upload-button">
                    Choose File

                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={handleLogoChange}
                    />
                  </label>
                </div>
              </section>

              {/* ===========================
                  JOB INFORMATION
              =========================== */}

              <section className="form-card">
                <div className="form-card-heading">
                  <div className="section-number">
                    02
                  </div>

                  <div>
                    <span>
                      JOB INFORMATION
                    </span>

                    <h2>
                      Describe the position
                    </h2>
                  </div>
                </div>

                <div className="field-grid">
                  <div className="field field-full">
                    <label htmlFor="jobTitle">
                      Job Title{" "}
                      <span>*</span>
                    </label>

                    <input
                      id="jobTitle"
                      name="jobTitle"
                      value={form.jobTitle}
                      onChange={handleChange}
                      placeholder="e.g. Senior React Developer"
                      required
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="category">
                      Job Category{" "}
                      <span>*</span>
                    </label>

                    <select
                      id="category"
                      name="category"
                      value={form.category}
                      onChange={handleChange}
                      required
                    >
                      <option value="">
                        Select category
                      </option>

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

                  <div className="field">
                    <label htmlFor="jobType">
                      Job Type{" "}
                      <span>*</span>
                    </label>

                    <select
                      id="jobType"
                      name="jobType"
                      value={form.jobType}
                      onChange={handleChange}
                      required
                    >
                      <option value="">
                        Select job type
                      </option>

                      {jobTypes.map((item) => (
                        <option
                          key={item}
                          value={item}
                        >
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="field">
                    <label htmlFor="workMode">
                      Work Mode{" "}
                      <span>*</span>
                    </label>

                    <select
                      id="workMode"
                      name="workMode"
                      value={form.workMode}
                      onChange={handleChange}
                      required
                    >
                      <option value="">
                        Select work mode
                      </option>

                      {workModes.map((item) => (
                        <option
                          key={item}
                          value={item}
                        >
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="field">
                    <label htmlFor="location">
                      Location{" "}
                      <span>*</span>
                    </label>

                    <input
                      id="location"
                      name="location"
                      value={form.location}
                      onChange={handleChange}
                      placeholder="e.g. Karachi, Pakistan"
                      required
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="experience">
                      Experience Required{" "}
                      <span>*</span>
                    </label>

                    <select
                      id="experience"
                      name="experience"
                      value={form.experience}
                      onChange={handleChange}
                      required
                    >
                      <option value="">
                        Select experience
                      </option>

                      {experienceLevels.map(
                        (item) => (
                          <option
                            key={item}
                            value={item}
                          >
                            {item}
                          </option>
                        )
                      )}
                    </select>
                  </div>

                  <div className="field field-full">
                    <label>
                      Salary Range
                    </label>

                    <div className="salary-row">
                      <div className="input-with-prefix">
                        <span>Rs.</span>

                        <input
                          name="salaryMin"
                          type="number"
                          min="0"
                          value={form.salaryMin}
                          onChange={handleChange}
                          placeholder="Minimum"
                        />
                      </div>

                      <span className="salary-separator">
                        to
                      </span>

                      <div className="input-with-prefix">
                        <span>Rs.</span>

                        <input
                          name="salaryMax"
                          type="number"
                          min="0"
                          value={form.salaryMax}
                          onChange={handleChange}
                          placeholder="Maximum"
                        />
                      </div>
                    </div>

                    <small className="field-help">
                      Leave blank if the salary is
                      negotiable or not disclosed.
                    </small>
                  </div>

                  <div className="field field-full">
                    <label htmlFor="skills">
                      Required Skills{" "}
                      <span>*</span>
                    </label>

                    <input
                      id="skills"
                      name="skills"
                      value={form.skills}
                      onChange={handleChange}
                      placeholder="React, JavaScript, Node.js, MongoDB"
                      required
                    />

                    <small className="field-help">
                      Separate skills with commas.
                    </small>
                  </div>
                </div>
              </section>

              {/* ===========================
                  JOB DESCRIPTION
              =========================== */}

              <section className="form-card">
                <div className="form-card-heading">
                  <div className="section-number">
                    03
                  </div>

                  <div>
                    <span>
                      JOB DESCRIPTION
                    </span>

                    <h2>
                      Give candidates the details
                    </h2>
                  </div>
                </div>

                <div className="field-stack">
                  <div className="field">
                    <label htmlFor="description">
                      Job Description{" "}
                      <span>*</span>
                    </label>

                    <textarea
                      id="description"
                      name="description"
                      value={form.description}
                      onChange={handleChange}
                      placeholder="Describe the role, your team, and what the successful candidate will work on."
                      rows="7"
                      required
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="responsibilities">
                      Responsibilities
                    </label>

                    <textarea
                      id="responsibilities"
                      name="responsibilities"
                      value={form.responsibilities}
                      onChange={handleChange}
                      placeholder={`• Build and maintain web applications
• Collaborate with the product team
• Write clean, maintainable code`}
                      rows="6"
                    />

                    <small className="field-help">
                      You can use one responsibility
                      per line.
                    </small>
                  </div>

                  <div className="field">
                    <label htmlFor="qualifications">
                      Qualifications & Requirements
                    </label>

                    <textarea
                      id="qualifications"
                      name="qualifications"
                      value={form.qualifications}
                      onChange={handleChange}
                      placeholder={`• Bachelor's degree or equivalent experience
• Strong communication skills
• Relevant professional experience`}
                      rows="6"
                    />
                  </div>
                </div>
              </section>

              {/* ===========================
                  APPLICATION
              =========================== */}

              <section className="form-card">
                <div className="form-card-heading">
                  <div className="section-number">
                    04
                  </div>

                  <div>
                    <span>
                      APPLICATION
                    </span>

                    <h2>
                      How should candidates apply?
                    </h2>
                  </div>
                </div>

                <div className="application-options">
                  <label
                    className={`application-option ${
                      form.applicationMethod ===
                      "email"
                        ? "active"
                        : ""
                    }`}
                  >
                    <input
                      type="radio"
                      name="applicationMethod"
                      value="email"
                      checked={
                        form.applicationMethod ===
                        "email"
                      }
                      onChange={handleChange}
                    />

                    <span className="radio-mark" />

                    <span>
                      <strong>
                        Apply by Email
                      </strong>

                      <small>
                        Receive applications directly
                        by email.
                      </small>
                    </span>
                  </label>

                  <label
                    className={`application-option ${
                      form.applicationMethod ===
                      "url"
                        ? "active"
                        : ""
                    }`}
                  >
                    <input
                      type="radio"
                      name="applicationMethod"
                      value="url"
                      checked={
                        form.applicationMethod ===
                        "url"
                      }
                      onChange={handleChange}
                    />

                    <span className="radio-mark" />

                    <span>
                      <strong>
                        External Application URL
                      </strong>

                      <small>
                        Send candidates to your own
                        application page.
                      </small>
                    </span>
                  </label>
                </div>

                {form.applicationMethod ===
                "email" ? (
                  <div className="field">
                    <label htmlFor="applicationEmail">
                      Application Email{" "}
                      <span>*</span>
                    </label>

                    <input
                      id="applicationEmail"
                      name="applicationEmail"
                      type="email"
                      value={
                        form.applicationEmail
                      }
                      onChange={handleChange}
                      placeholder="careers@company.com"
                      required
                    />
                  </div>
                ) : (
                  <div className="field">
                    <label htmlFor="applicationUrl">
                      Application URL{" "}
                      <span>*</span>
                    </label>

                    <input
                      id="applicationUrl"
                      name="applicationUrl"
                      type="url"
                      value={form.applicationUrl}
                      onChange={handleChange}
                      placeholder="https://company.com/careers/react-developer"
                      required
                    />
                  </div>
                )}
              </section>
            </div>

            {/* ===========================
                SIDEBAR
            =========================== */}

            <aside className="job-post-sidebar">
              <div className="publish-card">
                <span className="sidebar-eyebrow">
                  READY TO POST?
                </span>

                <h3>
                  Review & submit
                </h3>

                <p>
                  Your job will be reviewed before it
                  becomes visible to job seekers.
                </p>

                <div className="review-list">
                  <div>
                    <span>✓</span>
                    <p>
                      Reach candidates in Pakistan
                    </p>
                  </div>

                  <div>
                    <span>✓</span>
                    <p>
                      Professional job listing
                    </p>
                  </div>

                  <div>
                    <span>✓</span>
                    <p>
                      Manual moderation
                    </p>
                  </div>
                </div>

                <div className="field sidebar-expiry">
                  <label htmlFor="expiryDays">
                    Listing Duration
                  </label>

                  <select
                    id="expiryDays"
                    name="expiryDays"
                    value={form.expiryDays}
                    onChange={handleChange}
                  >
                    <option value="15">
                      15 days
                    </option>

                    <option value="30">
                      30 days
                    </option>

                    <option value="45">
                      45 days
                    </option>

                    <option value="60">
                      60 days
                    </option>
                  </select>
                </div>

                <button
                  className="submit-job-button"
                  type="submit"
                  disabled={submitting}
                >
                  {submitting
                    ? "Submitting..."
                    : "Submit Job for Review"}

                  {!submitting && (
                    <span>→</span>
                  )}
                </button>

                <p className="submit-note">
                  By submitting, you confirm that the
                  information provided is accurate and
                  that you are authorized to post this
                  vacancy.
                </p>
              </div>

              <div className="help-card">
                <div className="help-icon">
                  ?
                </div>

                <div>
                  <strong>
                    Need help?
                  </strong>

                  <p>
                    Make your job title clear and
                    include the most important skills
                    candidates need.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </form>
      </main>
    </div>
  );
}

export default JobPost;