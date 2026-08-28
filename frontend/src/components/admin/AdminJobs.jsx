import { useEffect, useMemo, useState } from "react";
import { apiUrl } from "../../api/apiBase";
import "./AdminJobs.css";

const statusOptions = ["pending", "approved", "rejected"];
const hiringStatusOptions = [
  { value: "not_hired_yet", label: "Not Hired Yet" },
  { value: "hired", label: "Hired" },
];

function getJobId(job) {
  return job._id || job.id;
}

function getAuthHeaders() {
  const token =
    localStorage.getItem("token") ||
    localStorage.getItem("authToken") ||
    localStorage.getItem("accessToken");

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

function formatDate(value) {
  if (!value) return "-";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "-";

  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function formatSalary(job) {
  const currency = job.salaryCurrency || "PKR";
  const min = job.salaryMin;
  const max = job.salaryMax;

  if (min == null && max == null) return "Not disclosed";
  if (min != null && max != null) {
    return `${currency} ${Number(min).toLocaleString()} - ${Number(max).toLocaleString()}`;
  }
  if (min != null) return `From ${currency} ${Number(min).toLocaleString()}`;
  return `Up to ${currency} ${Number(max).toLocaleString()}`;
}

function getHiringStatus(job) {
  if (job.hiringStatus === "hired" || job.hiring_status === "hired" || job.isHired === true) {
    return "hired";
  }

  return "not_hired_yet";
}

function getHiringStatusLabel(status) {
  return status === "hired" ? "Hired" : "Not Hired Yet";
}

export default function AdminJobs({ embedded = false }) {
  const [jobs, setJobs] = useState([]);
  const [statusFilter, setStatusFilter] = useState("pending");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);
  const [selectedJob, setSelectedJob] = useState(null);

  const selectedJobId = selectedJob ? getJobId(selectedJob) : null;

  const selectedJobFresh = useMemo(() => {
    if (!selectedJobId) return null;
    return jobs.find((job) => getJobId(job) === selectedJobId) || selectedJob;
  }, [jobs, selectedJob, selectedJobId]);

  useEffect(() => {
    fetchJobs(statusFilter);
  }, [statusFilter]);

  async function fetchJobs(status) {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(apiUrl(`admin/jobs?status=${status}`), {
        headers: getAuthHeaders(),
      });

      let data = {};
      try {
        data = await response.json();
      } catch {
        throw new Error("The server returned an invalid response.");
      }

      if (!response.ok || data.success === false) {
        throw new Error(data.message || `Failed to load ${status} jobs.`);
      }

      const nextJobs = Array.isArray(data)
        ? data
        : data.jobs || data.results || data.jobPostings || [];

      setJobs(nextJobs);
    } catch (err) {
      console.error("Failed to fetch admin jobs", err);
      setError(err.message || `Failed to load ${status} jobs.`);
      setJobs([]);
    } finally {
      setLoading(false);
    }
  }

  async function updateJobStatus(job, action) {
    const id = getJobId(job);
    if (!id) return;

    if (action === "reject" && !confirm("Reject this job post?")) {
      return;
    }

    try {
      setUpdatingId(id);

      const response = await fetch(apiUrl(`admin/jobs/${id}/${action}`), {
        method: "PATCH",
        headers: getAuthHeaders(),
      });

      let data = {};
      try {
        data = await response.json();
      } catch {
        throw new Error("The server returned an invalid response.");
      }

      if (!response.ok || data.success === false) {
        throw new Error(data.message || `Unable to ${action} job.`);
      }

      setJobs((current) => current.filter((item) => getJobId(item) !== id));
      if (selectedJobId === id) {
        setSelectedJob(null);
      }
    } catch (err) {
      console.error("Job status update failed", err);
      alert(err.message || "Action failed");
    } finally {
      setUpdatingId(null);
    }
  }

  async function updateHiringStatus(job, hiringStatus) {
    const id = getJobId(job);
    if (!id || updatingId === id) return;

    try {
      setUpdatingId(id);

      const response = await fetch(apiUrl(`admin/jobs/${id}/hiring-status`), {
        method: "PATCH",
        headers: getAuthHeaders(),
        body: JSON.stringify({ hiringStatus }),
      });

      let data = {};
      try {
        data = await response.json();
      } catch {
        throw new Error("The server returned an invalid response.");
      }

      if (!response.ok || data.success === false) {
        throw new Error(data.message || "Unable to update hiring status.");
      }

      const updatedJob = data.job || data.updatedJob || {
        ...job,
        hiringStatus,
        isHired: hiringStatus === "hired",
      };

      setJobs((current) =>
        current.map((item) => (getJobId(item) === id ? { ...item, ...updatedJob } : item))
      );

      if (selectedJobId === id) {
        setSelectedJob((current) => (current ? { ...current, ...updatedJob } : current));
      }
    } catch (err) {
      console.error("Hiring status update failed", err);
      alert(err.message || "Hiring status update failed");
    } finally {
      setUpdatingId(null);
    }
  }

  return (
    <div className={`admin-jobs-page ${embedded ? "embedded" : ""}`}>
      <div className="admin-jobs-header">
        <div>
          <h2>Job Approvals</h2>
          <p>Review employer-submitted job posts before they appear in search.</p>
        </div>

        <button
          type="button"
          className="admin-jobs-refresh"
          onClick={() => fetchJobs(statusFilter)}
          disabled={loading}
        >
          {loading ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      <div className="admin-jobs-tabs" aria-label="Job status filter">
        {statusOptions.map((status) => (
          <button
            key={status}
            type="button"
            className={statusFilter === status ? "active" : ""}
            onClick={() => setStatusFilter(status)}
          >
            {status}
          </button>
        ))}
      </div>

      <div className="admin-jobs-card">
        <table className="admin-jobs-table">
          <thead>
            <tr>
              <th>Company</th>
              <th>Job</th>
              <th>Location</th>
              <th>Type</th>
              <th>Status</th>
              <th>Hiring</th>
              <th>Submitted</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {loading && (
              <tr>
                <td colSpan="8" className="admin-jobs-empty">
                  Loading jobs...
                </td>
              </tr>
            )}

            {!loading && jobs.length === 0 && (
              <tr>
                <td colSpan="8" className="admin-jobs-empty">
                  {error || `No ${statusFilter} jobs`}
                </td>
              </tr>
            )}

            {!loading &&
              jobs.map((job) => {
                const id = getJobId(job);
                const hiringStatus = getHiringStatus(job);

                return (
                  <tr key={id}>
                    <td data-label="Company">
                      <strong>{job.companyName || "Unknown company"}</strong>
                      <small>{job.companyEmail || "-"}</small>
                    </td>
                    <td data-label="Job">
                      <strong>{job.jobTitle || "Untitled job"}</strong>
                      <small>{job.category || "-"}</small>
                    </td>
                    <td data-label="Location">{job.location || "-"}</td>
                    <td data-label="Type">{job.jobType || "-"}</td>
                    <td data-label="Status">
                      <span className={`admin-job-status ${job.status || statusFilter}`}>
                        {job.status || statusFilter}
                      </span>
                    </td>
                    <td data-label="Hiring">
                      <div className="admin-hiring-toggle">
                        {hiringStatusOptions.map((option) => (
                          <button
                            key={option.value}
                            type="button"
                            className={hiringStatus === option.value ? "active" : ""}
                            disabled={updatingId === id || statusFilter !== "approved"}
                            onClick={() => updateHiringStatus(job, option.value)}
                          >
                            {option.label}
                          </button>
                        ))}
                      </div>
                    </td>
                    <td data-label="Submitted">{formatDate(job.createdAt)}</td>
                    <td data-label="Action">
                      <div className="admin-job-actions">
                        <button
                          type="button"
                          className="admin-job-btn view"
                          onClick={() => setSelectedJob(job)}
                        >
                          View
                        </button>

                        {statusFilter === "pending" && (
                          <button
                            type="button"
                            className="admin-job-btn approve"
                            disabled={updatingId === id}
                            onClick={() => updateJobStatus(job, "approve")}
                          >
                            Approve
                          </button>
                        )}

                        {statusFilter !== "rejected" && (
                          <button
                            type="button"
                            className="admin-job-btn reject"
                            disabled={updatingId === id}
                            onClick={() => updateJobStatus(job, "reject")}
                          >
                            Reject
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>

      {selectedJobFresh && (
        <div className="admin-job-modal-overlay" onClick={() => setSelectedJob(null)}>
          <section className="admin-job-modal" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              className="admin-job-modal-close"
              onClick={() => setSelectedJob(null)}
              aria-label="Close job details"
            >
              x
            </button>

            <span className={`admin-job-status ${selectedJobFresh.status || statusFilter}`}>
              {selectedJobFresh.status || statusFilter}
            </span>

            <div className="admin-job-hiring-panel">
              <span>Hiring Status</span>
              <div className="admin-hiring-toggle">
                {hiringStatusOptions.map((option) => {
                  const hiringStatus = getHiringStatus(selectedJobFresh);

                  return (
                    <button
                      key={option.value}
                      type="button"
                      className={hiringStatus === option.value ? "active" : ""}
                      disabled={updatingId === selectedJobId || statusFilter !== "approved"}
                      onClick={() => updateHiringStatus(selectedJobFresh, option.value)}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
              <strong>{getHiringStatusLabel(getHiringStatus(selectedJobFresh))}</strong>
            </div>

            <h3>{selectedJobFresh.jobTitle || "Untitled job"}</h3>
            <p className="admin-job-company">
              {selectedJobFresh.companyName || "Unknown company"} | {selectedJobFresh.location || "-"}
            </p>

            <div className="admin-job-detail-grid">
              <div>
                <span>Category</span>
                <strong>{selectedJobFresh.category || "-"}</strong>
              </div>
              <div>
                <span>Job Type</span>
                <strong>{selectedJobFresh.jobType || "-"}</strong>
              </div>
              <div>
                <span>Work Mode</span>
                <strong>{selectedJobFresh.workMode || "-"}</strong>
              </div>
              <div>
                <span>Experience</span>
                <strong>{selectedJobFresh.experience || "-"}</strong>
              </div>
              <div>
                <span>Salary</span>
                <strong>{formatSalary(selectedJobFresh)}</strong>
              </div>
              <div>
                <span>Expires</span>
                <strong>{formatDate(selectedJobFresh.expiresAt)}</strong>
              </div>
            </div>

            <div className="admin-job-section">
              <h4>Description</h4>
              <p>{selectedJobFresh.description || "-"}</p>
            </div>

            <div className="admin-job-section">
              <h4>Skills</h4>
              <div className="admin-job-skills">
                {(selectedJobFresh.skills || []).length > 0 ? (
                  selectedJobFresh.skills.map((skill) => <span key={skill}>{skill}</span>)
                ) : (
                  <span>Not provided</span>
                )}
              </div>
            </div>

            <div className="admin-job-section">
              <h4>Application</h4>
              <p>{selectedJobFresh.applicationEmail || selectedJobFresh.applicationUrl || "-"}</p>
            </div>

            <div className="admin-job-modal-actions">
              {statusFilter === "pending" && (
                <button
                  type="button"
                  className="admin-job-btn approve"
                  disabled={updatingId === selectedJobId}
                  onClick={() => updateJobStatus(selectedJobFresh, "approve")}
                >
                  Approve Job
                </button>
              )}
              {statusFilter !== "rejected" && (
                <button
                  type="button"
                  className="admin-job-btn reject"
                  disabled={updatingId === selectedJobId}
                  onClick={() => updateJobStatus(selectedJobFresh, "reject")}
                >
                  Reject Job
                </button>
              )}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
