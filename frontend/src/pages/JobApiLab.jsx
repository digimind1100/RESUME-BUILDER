import React, { useState } from "react";
import "./JobApiLab.css";

const providers = ["Adzuna", "Jooble"];

const countries = [
  "Pakistan",
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "United Arab Emirates",
  "Saudi Arabia",
  "Netherlands",
  "Germany",
];

const testSearches = [
  "React Developer",
  "Full Stack Developer",
  "Software Engineer",
  "SEO Specialist",
  "Graphic Designer",
  "Teacher",
  "Accountant",
];

function JobApiLab() {
  const [provider, setProvider] = useState("Adzuna");
  const [country, setCountry] = useState("Pakistan");
  const [search, setSearch] = useState("React Developer");
  const [loading, setLoading] = useState(false);
  const [tested, setTested] = useState(false);

  const runTest = () => {
    setLoading(true);
    setTested(false);

    setTimeout(() => {
      setLoading(false);
      setTested(true);
    }, 900);
  };

  return (
    <div className="api-lab">
      <header className="api-lab-header">
        <div>
          <div className="api-lab-title">
            <span className="api-lab-icon">API</span>

            <div>
              <h1>Job API Lab</h1>
              <p>Private testing environment</p>
            </div>
          </div>
        </div>

        <div className="api-lab-status">
          <span></span>
          PRIVATE LAB
        </div>
      </header>

      <main className="api-lab-main">
        <section className="api-lab-intro">
          <span>JOB DATA RESEARCH</span>

          <h2>Test real job data before integration</h2>

          <p>
            Use this private laboratory to compare job providers, inspect their
            results and determine whether their data is suitable for
            ResumeBuilder.pk.
          </p>
        </section>

        <section className="api-test-panel">
          <div className="panel-heading">
            <div>
              <span>API TEST</span>
              <h3>Search configuration</h3>
            </div>

            <div className="provider-status">
              <span className="status-dot"></span>
              Ready
            </div>
          </div>

          <div className="api-form">
            <div className="form-field">
              <label>Job Provider</label>

              <select
                value={provider}
                onChange={(e) => setProvider(e.target.value)}
              >
                {providers.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label>Country</label>

              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
              >
                {countries.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </div>

            <div className="form-field search-form-field">
              <label>Job Search</label>

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="e.g. React Developer"
              />
            </div>

            <button
              className="run-test-button"
              onClick={runTest}
              disabled={loading || !search.trim()}
            >
              {loading ? "Testing..." : "Test API"}
            </button>
          </div>

          <div className="quick-searches">
            <span>Quick tests:</span>

            {testSearches.map((item) => (
              <button
                key={item}
                onClick={() => setSearch(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        <section className="results-section">
          <div className="results-heading">
            <div>
              <span>RESULTS</span>
              <h3>Provider response</h3>
            </div>

            {tested && (
              <div className="result-count">
                Test completed
              </div>
            )}
          </div>

          {!tested && !loading && (
            <div className="empty-state">
              <div className="empty-icon">⌁</div>

              <h3>Ready to test</h3>

              <p>
                Choose a provider, country and job search above, then click
                <strong> Test API</strong>.
              </p>
            </div>
          )}

          {loading && (
            <div className="empty-state">
              <div className="loading-spinner"></div>

              <h3>Running test...</h3>

              <p>
                Preparing the {provider} request for{" "}
                <strong>{search}</strong>.
              </p>
            </div>
          )}

          {tested && (
            <div className="test-result">
              <div className="result-summary">
                <div className="summary-card">
                  <span>Provider</span>
                  <strong>{provider}</strong>
                </div>

                <div className="summary-card">
                  <span>Search</span>
                  <strong>{search}</strong>
                </div>

                <div className="summary-card">
                  <span>Country</span>
                  <strong>{country}</strong>
                </div>

                <div className="summary-card">
                  <span>Status</span>
                  <strong className="pending-status">
                    Awaiting API
                  </strong>
                </div>
              </div>

              <div className="api-not-connected">
                <div className="api-not-connected-icon">!</div>

                <div>
                  <h3>{provider} is not connected yet</h3>

                  <p>
                    This test page is ready. The next step is to connect the
                    real {provider} API and display its actual response here.
                  </p>

                  <div className="next-step">
                    <strong>Next:</strong>{" "}
                    Add API credentials and make the first real request.
                  </div>
                </div>
              </div>

              <div className="raw-response">
                <div className="raw-response-header">
                  <div>
                    <span>RAW RESPONSE</span>
                    <strong>API JSON will appear here</strong>
                  </div>

                  <span className="json-badge">JSON</span>
                </div>

                <pre>
{`{
  "status": "not_connected",
  "provider": "${provider}",
  "country": "${country}",
  "query": "${search}",
  "jobs": []
}`}
                </pre>
              </div>
            </div>
          )}
        </section>

        <section className="research-section">
          <div className="research-heading">
            <span>WHAT WE ARE MEASURING</span>
            <h3>API quality checklist</h3>
          </div>

          <div className="checklist">
            <div className="check-item">
              <span>01</span>
              <div>
                <strong>Job volume</strong>
                <p>How many relevant jobs are returned?</p>
              </div>
            </div>

            <div className="check-item">
              <span>02</span>
              <div>
                <strong>Data quality</strong>
                <p>Company, location, salary, description and skills.</p>
              </div>
            </div>

            <div className="check-item">
              <span>03</span>
              <div>
                <strong>Freshness</strong>
                <p>How recent are the available jobs?</p>
              </div>
            </div>

            <div className="check-item">
              <span>04</span>
              <div>
                <strong>Coverage</strong>
                <p>Pakistan first, then international markets.</p>
              </div>
            </div>

            <div className="check-item">
              <span>05</span>
              <div>
                <strong>Duplicates</strong>
                <p>Can we identify repeated jobs from different sources?</p>
              </div>
            </div>

            <div className="check-item">
              <span>06</span>
              <div>
                <strong>Application links</strong>
                <p>Can users reach the original job posting?</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default JobApiLab;