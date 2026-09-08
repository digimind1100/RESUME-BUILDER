import { useCallback, useEffect, useState } from "react";
import { API_BASE_URL } from "../../api/apiBase";

const API_BASE = API_BASE_URL;

const analyticsEndpoint = API_BASE.endsWith("/api")
  ? `${API_BASE}/admin/analytics`
  : `${API_BASE}/api/admin/analytics`;

const emptyAnalytics = {
  coverLetters: {
    generated: 0,
    downloaded: 0,
    downloadsByFormat: { pdf: 0, word: 0 },
    usersWhoGenerated: 0,
    usersWhoDownloaded: 0,
  },
  users: {
    signedUp: 0,
    loggedIn: 0,
    loginEvents: 0,
    downloadedResume: 0,
    resumeDownloads: 0,
    resumeDownloaderPercentage: 0,
  },
};

const formatNumber = (value) => new Intl.NumberFormat().format(Number(value) || 0);

function MetricCard({ label, value, detail }) {
  return (
    <article className="admin-analytics-card">
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{detail}</small>
    </article>
  );
}

export default function AdminAnalytics() {
  const [analytics, setAnalytics] = useState(emptyAnalytics);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadAnalytics = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const token = localStorage.getItem("token");
      const response = await fetch(analyticsEndpoint, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!response.ok) {
        throw new Error("Could not load analytics");
      }

      const data = await response.json();
      setAnalytics(data.analytics || emptyAnalytics);
    } catch (err) {
      console.error("Admin analytics error:", err);
      setError("Analytics could not be loaded. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAnalytics();
  }, [loadAnalytics]);

  const coverLetters = analytics.coverLetters || emptyAnalytics.coverLetters;
  const users = analytics.users || emptyAnalytics.users;

  return (
    <div className="admin-analytics">
      <header className="admin-analytics-header">
        <div>
          <h2>Owner Analytics</h2>
          <p>Cover-letter activity and the signup-to-resume-download funnel.</p>
        </div>
        <button
          type="button"
          className="admin-analytics-refresh"
          onClick={loadAnalytics}
          disabled={loading}
        >
          {loading ? "Loading..." : "Refresh"}
        </button>
      </header>

      {error ? <p className="admin-analytics-error">{error}</p> : null}

      <section className="admin-analytics-section">
        <h3>Cover Letters</h3>
        <div className="admin-analytics-grid">
          <MetricCard
            label="Generated"
            value={formatNumber(coverLetters.generated)}
            detail={`${formatNumber(coverLetters.usersWhoGenerated)} users generated a letter`}
          />
          <MetricCard
            label="Downloaded"
            value={formatNumber(coverLetters.downloaded)}
            detail={`${formatNumber(coverLetters.usersWhoDownloaded)} users downloaded a letter`}
          />
          <MetricCard
            label="PDF Downloads"
            value={formatNumber(coverLetters.downloadsByFormat?.pdf)}
            detail="Cover letters exported as PDF"
          />
          <MetricCard
            label="Word Downloads"
            value={formatNumber(coverLetters.downloadsByFormat?.word)}
            detail="DOC and DOCX exports combined"
          />
        </div>
      </section>

      <section className="admin-analytics-section">
        <h3>User Funnel</h3>
        <div className="admin-analytics-grid">
          <MetricCard label="Signed Up" value={formatNumber(users.signedUp)} detail="Registered non-admin users" />
          <MetricCard label="Logged In" value={formatNumber(users.loggedIn)} detail={`${formatNumber(users.loginEvents)} successful login events`} />
          <MetricCard label="Resume Downloaders" value={formatNumber(users.downloadedResume)} detail={`${formatNumber(users.resumeDownloads)} total resume PDF downloads`} />
          <MetricCard label="Download Conversion" value={`${Number(users.resumeDownloaderPercentage || 0).toFixed(1)}%`} detail="Signed-up users who downloaded a resume" />
        </div>
      </section>

      <section className="admin-analytics-section">
        <h3>Users by Country</h3>
        <p>Approximate countries of registered non-admin users, detected at signup or login. Users without country information appear as Unknown.</p>
        {users.byCountry?.length ? (
          <table className="admin-country-table">
            <thead><tr><th scope="col">Country</th><th scope="col">Users</th></tr></thead>
            <tbody>
              {users.byCountry.map(({ countryCode, country, count }) => (
                <tr key={countryCode || "unknown"}>
                  <td>{country || "Unknown"}{countryCode ? ` (${countryCode})` : ""}</td>
                  <td>{formatNumber(count)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : <p>{loading ? "Loading country counts..." : "No country counts available yet."}</p>}
      </section>

      <p className="admin-analytics-note">
        Login and cover-letter format tracking starts with this release. Existing signup,
        resume-download, and cover-letter-generation totals include stored history.
      </p>
    </div>
  );
}
