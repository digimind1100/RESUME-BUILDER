import { useMemo } from "react";
import { FiBarChart2, FiBriefcase, FiCreditCard, FiMessageSquare } from "react-icons/fi";
import { useLocation, useNavigate } from "react-router-dom";
import AdminAnalytics from "./AdminAnalytics";
import AdminJobs from "./AdminJobs";
import AdminPendingPayments from "./AdminPendingPayments";
import AdminReviews from "./AdminReviews";
import AdminPricingVotes from "./AdminPricingVotes";
import "./AdminDashboard.css";

const sections = [
  { id: "votes", label: "Pricing votes", description: "Rs 199, Rs 399 and Rs 599 poll results.", path: "/admin/pricing-votes", icon: FiBarChart2 },
  {
    id: "analytics",
    label: "Analytics",
    description: "Cover letters, users, and resume downloads.",
    path: "/admin",
    icon: FiBarChart2,
  },
  {
    id: "payments",
    label: "Payments",
    description: "Approve or reject pending manual payments.",
    path: "/admin/payments",
    icon: FiCreditCard,
  },
  {
    id: "reviews",
    label: "Reviews",
    description: "Moderate reviews and home page cards.",
    path: "/admin/reviews",
    icon: FiMessageSquare,
  },
  {
    id: "jobs",
    label: "Jobs",
    description: "Approve or reject employer job posts.",
    path: "/admin/jobs",
    icon: FiBriefcase,
  },
];

export default function AdminDashboard() {
  const location = useLocation();
  const navigate = useNavigate();

  const activeSection = useMemo(() => {
    if (location.pathname.includes("/pricing-votes")) return "votes";
    if (location.pathname.includes("/review")) return "reviews";
    if (location.pathname.includes("/payment")) return "payments";
    if (location.pathname.includes("/jobs")) return "jobs";
    return "analytics";
  }, [location.pathname]);

  return (
    <main className="admin-dashboard">
      <aside className="admin-dashboard-sidebar" aria-label="Admin sections">
        <div className="admin-dashboard-brand">
          <span className="admin-dashboard-kicker">Admin</span>
          <h1>Dashboard</h1>
        </div>

        <nav className="admin-dashboard-nav">
          {sections.map((section) => {
            const Icon = section.icon;
            const isActive = activeSection === section.id;

            return (
              <button
                key={section.id}
                type="button"
                className={isActive ? "active" : ""}
                onClick={() => navigate(section.path)}
                aria-current={isActive ? "page" : undefined}
              >
                <Icon aria-hidden="true" />
                <span>
                  <strong>{section.label}</strong>
                  <small>{section.description}</small>
                </span>
              </button>
            );
          })}
        </nav>
      </aside>

      <section className="admin-dashboard-content">
        {activeSection === "votes" ? (
          <AdminPricingVotes />
        ) : activeSection === "reviews" ? (
          <AdminReviews embedded />
        ) : activeSection === "payments" ? (
          <AdminPendingPayments embedded />
        ) : activeSection === "jobs" ? (
          <AdminJobs embedded />
        ) : (
          <AdminAnalytics />
        )}
      </section>
    </main>
  );
}
