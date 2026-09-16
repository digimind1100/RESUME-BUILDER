const express = require("express");
const JobPosting = require("../models/JobPosting");

const router = express.Router();

const {
  searchJoobleJobs,
  searchAdzunaJobs,
} = require("../services/jobSearchService");

function escapeRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function normalizePage(value) {
  const page = Number(value);
  return Number.isInteger(page) && page > 0 ? page : 1;
}

function normalizeLimit(value) {
  const limit = Number(value);

  if (!Number.isInteger(limit) || limit <= 0) {
    return 20;
  }

  return Math.min(limit, 50);
}

function buildSalary(job) {
  return {
    min: job.salaryMin ?? null,
    max: job.salaryMax ?? null,
    currency: job.salaryCurrency || "PKR",
  };
}

function normalizeResumeBuilderJob(job) {
  return {
    id: String(job._id),
    provider: "resume-builder",
    sourceType: "internal",
    hiringStatus: job.hiringStatus,
    source: "ResumeBuilder.pk",
    source_url: job.applicationUrl || "",
    title: job.jobTitle,
    company: job.companyName,
    location: job.location,
    job_type: job.jobType,
    category: job.category,
    salary: buildSalary(job),
    description: job.description,
    created_at: job.createdAt,
    updated_at: job.updatedAt,
  };
}

// --------------------------------------------------
// MAIN JOB SEARCH
// GET /api/jobs/search
// --------------------------------------------------
router.get("/search", async (req, res) => {
  try {
    const {
      query = "",
      location = "",
      category = "",
      jobType = "",
      page = 1,
      results_per_page = 20,
    } = req.query;

    const normalizedPage = normalizePage(page);
    const limit = normalizeLimit(results_per_page);
    const skip = (normalizedPage - 1) * limit;
    const now = new Date();

    const filter = {
      status: "approved",
      $or: [
        { expiresAt: null },
        { expiresAt: { $exists: false } },
        { expiresAt: { $gt: now } },
      ],
    };

    const andFilters = [];

    if (query) {
      const regex = new RegExp(escapeRegex(query), "i");
      andFilters.push({
        $or: [
          { jobTitle: regex },
          { companyName: regex },
          { description: regex },
          { skills: regex },
        ],
      });
    }

    if (location) {
      andFilters.push({ location: new RegExp(escapeRegex(location), "i") });
    }

    if (category) {
      andFilters.push({ category: new RegExp(`^${escapeRegex(category)}$`, "i") });
    }

    if (jobType) {
      andFilters.push({ jobType: new RegExp(`^${escapeRegex(jobType)}$`, "i") });
    }

    if (andFilters.length > 0) {
      filter.$and = andFilters;
    }

    const internalSearch = Promise.all([
      JobPosting.countDocuments(filter),
      JobPosting.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
    ]);

    const [internal, jooble] = await Promise.allSettled([
      internalSearch,
      searchJoobleJobs({ query, location: location || "Pakistan", page: normalizedPage, resultsPerPage: limit }),
    ]);
    const warnings = [];
    for (const [source, result] of [["ResumeBuilder", internal], ["Jooble", jooble]]) {
      if (result.status === "rejected") {
        // Never log provider response bodies or URLs containing credentials.
        console.warn("Job search source unavailable", { source, errorType: result.reason?.name || "Error" });
        warnings.push(`${source} jobs are temporarily unavailable. Please try again.`);
      }
    }
    if (internal.status === "rejected" && jooble.status === "rejected") {
      return res.status(503).json({ success: false, message: "Job search is temporarily unavailable. Please try again." });
    }
    const [internalCount, internalJobs] = internal.status === "fulfilled" ? internal.value : [0, []];
    const external = jooble.status === "fulfilled" ? jooble.value : { totalCount: 0, jobs: [] };
    return res.json({
      success: true,
      count: internalCount + external.totalCount,
      // Each source advances independently; a page includes up to limit jobs per source.
      hasMore: normalizedPage * limit < Math.max(internalCount, external.totalCount),
      results: [...internalJobs.map(normalizeResumeBuilderJob), ...external.jobs],
      warnings,
    });
  } catch (error) {
    console.error("Job search failed", { errorType: error.name });

    return res.status(500).json({
      success: false,
      message: "Job search failed. Please try again.",
    });
  }
});

// --------------------------------------------------
// JOOBLE TEST
// GET /api/jobs/jooble-test
// --------------------------------------------------
router.get("/jooble-test", async (req, res) => {
  try {
    const {
      query = "React Developer",
      location = "Karachi",
      page = 1,
      results_per_page = 20,
    } = req.query;

    const result = await searchJoobleJobs({
      query,
      location,
      page,
      resultsPerPage: results_per_page,
    });

    return res.json({
      success: true,
      provider: result.provider,
      query,
      location,
      page: Number(page),
      results_per_page: Number(results_per_page),
      totalCount: result.totalCount,
      results: result.jobs,
    });
  } catch (error) {
    console.error("Jooble test error:", error.message);

    return res.status(500).json({
      success: false,
      message: error.message || "Jooble test failed.",
    });
  }
});

// --------------------------------------------------
// ADZUNA TEST
// GET /api/jobs/adzuna-test
// --------------------------------------------------
router.get("/adzuna-test", async (req, res) => {
  try {
    const {
      query = "React Developer",
      country = "us",
      page = 1,
      results_per_page = 20,
    } = req.query;

    const result = await searchAdzunaJobs({
      query,
      country,
      page,
      resultsPerPage: results_per_page,
    });

    return res.json({
      success: true,
      provider: result.provider,
      query,
      country,
      page: Number(page),
      results_per_page: Number(results_per_page),
      count: result.totalCount,
      results: result.jobs,
    });
  } catch (error) {
    console.error("Adzuna test error:", error.message);

    return res.status(500).json({
      success: false,
      message: error.message || "Adzuna test failed.",
    });
  }
});

module.exports = router;
