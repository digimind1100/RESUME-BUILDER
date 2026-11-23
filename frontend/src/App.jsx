import React, { useEffect, useState } from "react";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./components/Home";
import ResumeBuilder from "./components/ResumeBuilder";
import ResumeBuilderQR from "./components/ResumeBuilderQR";
import Templates from "./components/Templates";
import CoverLetterPanel from "./components/CoverLetterPanel";
import PreviewPanelQRPage from "./components/PreviewPanelQRPage";
import CoverLetterPage from "./components/CoverLetterPage";
import CleanProfessional from "./Template/CleanProfessional/CleanProfessional";
import CreativeBold from "./Template/CreativeBold/CreativeBold";
import MinimalAccent from "./Template/MinimalAccent/MinimalAccent";
import ElegantClassic from "./Template/ElegantClassic/ElegantClassic";
import MedicalElites from "./Template/MedicalElite/MedicalElite";
import EngineerElites from "./Template/EngineerElite/EngineerElite";
import SoftTech from "./Template/SoftTech/SoftTech";
import EngineerPrime from "./Template/EngineerPrime/EngineerPrime";
import DataElite from "./Template/DataElite/DataElite";
import AviationPro from "./Template/AviationPro/AviationPro";
import BankJob from "./Template/BankJob/BankJob";
import BankJobClean from "./Template/BankJobClean/BankJobClean";
import BankJobCleanNoPhoto from "./Template/BankJobCleanNoPhoto/BankJobCleanNoPhoto";
import Web2CommunityManagerPhoto from "./Template/Web2CommunityManagerPhoto/Web2CommunityManagerPhoto";
import Web3SeniorCommunityManager from "./Template/Web3SeniorCommunityManager/Web3SeniorCommunityManager";
import Web2CommunityManager from "./Template/Web2CommunityManager/Web2CommunityManager";
import FreeBasic from "./Template/FreeBasic/FreeBasic";
import ProductionManager from "./Template/ProductionManager/ProductionManager";
import TeacherElite from "./Template/TeacherElite/TeacherElite";
import BuilderGuard from "./components/guards/BuilderGuard";
import { Toaster } from "react-hot-toast";
import Policies from "./components/Policies";
import Features from "./components/Features";
import Contact from "./components/Contact";
import AdminGuard from "./components/admin/AdminGuard";
import AdminDashboard from "./components/admin/AdminDashboard";
import ReviewsPage from "./components/ReviewsPage";
import BlogPost from "./pages/BlogPost";
import HomePageCvMaker from "./pages/HomePageCvMaker";
import HomePageAiResumeBuilder from "./pages/HomePageAiResumeBuilder";
import HomePageResumeBuilder from "./pages/HomePageResumeBuilder";
import HomePageCoverLetterBuilder from "./pages/HomePageCoverLetterBuilder";
import CoverLetterExamples from "./pages/CoverLetterExamples";
import Pricing from "./components/Pricing";
import ScrollToTop from "./components/ScrollToTop";
import TestPagination from "./Template/TestPagination/TestPagination";
import FlorenceClassic from "./Template/FlorenceClassic/FlorenceClassic";
import ReferenceDocument from "./Template/ReferenceDocument/ReferenceDocument";
import Blog from "./pages/Blog";
import ContentAndCategories from "./content-categories/ContentCategories";
import ResumeGuide from "./content-categories/resume-guides/ResumeGuide";
import ResumeExamples from "./content-categories/resume-examples/ResumeExamples";
import CvMakerGuides from "./content-categories/cv-maker-guides/CvMakerGuides";
import CvMakerGuideArticle from "./content-categories/cv-maker-guides/CvMakerGuideArticle";
import CareerAdvice from "./content-categories/career-advice/CareerAdvice";
import CareerAdviceArticle, { careerAdviceArticles } from "./content-categories/career-advice/CareerAdviceArticle";
import InternationalCareer from "./content-categories/international-career/InternationalCareer";
import InternationalCareerArticle, { internationalCareerArticles } from "./content-categories/international-career/InternationalCareerArticle";
import BestCvFormatForFreshers from "./content-categories/resume-guides/BestCvFormatForFreshers";
import HowToMakeAtsFriendlyResume from "./content-categories/resume-guides/HowToMakeAtsFriendlyResume";
import SoftwareEngineerResume2026 from "./content-categories/resume-examples/SoftwareEngineerResume2026";
import AccountantResume2026 from "./content-categories/resume-examples/AccountantResume2026";
import TeacherResume2026 from "./content-categories/resume-examples/TeacherResume2026";
import SalesExecutiveResume2026 from "./content-categories/resume-examples/SalesExecutiveResume2026";
import GraphicDesignerResume2026 from "./content-categories/resume-examples/GraphicDesignerResume2026";
import CustomerServiceResume2026 from "./content-categories/resume-examples/CustomerServiceResume2026";
import HrManagerResume2026 from "./content-categories/resume-examples/HrManagerResume2026";
import TextileMerchandiserResume2026 from "./content-categories/resume-examples/TextileMerchandiserResume2026";
import ProductionManagerResume2026 from "./content-categories/resume-examples/ProductionManagerResume2026";
import DataEntryOperatorResume2026 from "./content-categories/resume-examples/DataEntryOperatorResume2026";
import BankJobCvFormatPakistan2026 from "./content-categories/resume-examples/BankJobCvFormatPakistan2026";
import NurseCvExample2026 from "./content-categories/resume-examples/NurseCvExample2026";
import CivilEngineerCvExample2026 from "./content-categories/resume-examples/CivilEngineerCvExample2026";
import MechanicalEngineerCvExample2026 from "./content-categories/resume-examples/MechanicalEngineerCvExample2026";
import ElectricalEngineerCvExample2026 from "./content-categories/resume-examples/ElectricalEngineerCvExample2026";
import OfficeAssistantCvExample2026 from "./content-categories/resume-examples/OfficeAssistantCvExample2026";
import HowToWriteWorkExperienceResume from "./content-categories/resume-guides/HowToWriteWorkExperienceResume";
import BestSkillsForResume2026 from "./content-categories/resume-guides/BestSkillsForResume2026";
import HowToWriteProfessionalSummary from "./content-categories/resume-guides/HowToWriteProfessionalSummary";
import AtsResumeGuide from "./content-categories/resume-guides/AtsResumeGuide";
import ResumeMistakesToAvoid2026 from "./content-categories/resume-guides/ResumeMistakesToAvoid2026";
import HowToWriteAchievementsResume from "./content-categories/resume-guides/HowToWriteAchievementsResume";
import OnePageVsTwoPageResume from "./content-categories/resume-guides/OnePageVsTwoPageResume";
import ResumeChecklistBeforeApplying from "./content-categories/resume-guides/ResumeChecklistBeforeApplying";
import HowToWriteCoverLetter from "./content-categories/cover-letter/HowToWriteCoverLetter";
import CoverLetterCategory from "./content-categories/cover-letter/CoverLetterCategory";
import CoverLetterArticle, { coverLetterArticles } from "./content-categories/cover-letter/CoverLetterArticle";
import AtsKeywordsForResumes from "./content-categories/resume-guides/AtsKeywordsForResumes";
import JobSearchLab from "./pages/JobSearchLab";
import JobApiLab from "./pages/JobApiLab";
import JobPost from "./pages/JobPost";
import JazzCashReturnNotice from "./components/payment/JazzCashReturnNotice";
const routePrefixes = [
  "/cv-maker",
  "/ai-resume-builder",
  "/resume-builder",
  "/cover-letter-builder",
];

const resumeGuideArticleRoutes = [
  { slug: "best-cv-format-for-freshers-in-pakistan-2026", component: BestCvFormatForFreshers },
  { slug: "how-to-make-ats-friendly-resume-in-pakistan-2026", component: HowToMakeAtsFriendlyResume },
  { slug: "how-to-write-work-experience-on-a-resume", component: HowToWriteWorkExperienceResume },
  { slug: "best-skills-for-a-resume-2026", component: BestSkillsForResume2026 },
  { slug: "how-to-write-a-professional-summary", component: HowToWriteProfessionalSummary },
  { slug: "ats-resume-guide", component: AtsResumeGuide },
  { slug: "resume-mistakes-to-avoid", component: ResumeMistakesToAvoid2026 },
  { slug: "how-to-write-achievements-on-a-resume", component: HowToWriteAchievementsResume },
  { slug: "one-page-vs-two-page-resume", component: OnePageVsTwoPageResume },
  { slug: "resume-checklist-before-applying", component: ResumeChecklistBeforeApplying },
  { slug: "ats-keywords-for-resumes", component: AtsKeywordsForResumes },
];

const resumeExampleArticleRoutes = [
  { slug: "software-engineer-resume-example-2026", component: SoftwareEngineerResume2026 },
  { slug: "accountant-resume-example-2026", component: AccountantResume2026 },
  { slug: "teacher-resume-example-2026", component: TeacherResume2026 },
  { slug: "sales-executive-resume-example-2026", component: SalesExecutiveResume2026 },
  { slug: "graphic-designer-resume-example-2026", component: GraphicDesignerResume2026 },
  { slug: "customer-service-representative-resume-example-2026", component: CustomerServiceResume2026 },
  { slug: "hr-manager-resume-example-2026", component: HrManagerResume2026 },
  { slug: "textile-merchandiser-resume-example-2026", component: TextileMerchandiserResume2026 },
  { slug: "production-manager-resume-example-2026", component: ProductionManagerResume2026 },
  { slug: "data-entry-operator-resume-example-2026", component: DataEntryOperatorResume2026 },
  { slug: "bank-job-cv-format-in-pakistan-2026", component: BankJobCvFormatPakistan2026 },
  { slug: "nurse-cv-example-2026", component: NurseCvExample2026 },
  { slug: "civil-engineer-cv-example-2026", component: CivilEngineerCvExample2026 },
  { slug: "mechanical-engineer-cv-example-2026", component: MechanicalEngineerCvExample2026 },
  { slug: "electrical-engineer-cv-example-2026", component: ElectricalEngineerCvExample2026 },
  { slug: "office-assistant-cv-example-2026", component: OfficeAssistantCvExample2026 },
];

const legacyGuideSlugAliases = new Map([
  ["top-resume-mistakes-to-avoid-in-pakistan-2026", "resume-mistakes-to-avoid"],
  ["best-resume-skills-for-jobs-in-pakistan-2026", "best-skills-for-a-resume-2026"],
  ["resume-vs-cv-difference-pakistan", "resume-vs-cv-difference-in-pakistan-2026"],
]);

const legacyExampleSlugAliases = new Map([
  ["electrician-cv-example-2026", "electrical-engineer-cv-example-2026"],
]);

const legacyCoverLetterSlugAliases = new Map([
  ["cover-letter-vs-resume", "cv-and-cover-letter"],
]);

function getLegacyContentRedirect(pathname) {
  const trimmedPath = pathname.replace(/\/+$/, "") || "/";
  let normalizedPath = trimmedPath;

  for (const prefix of routePrefixes) {
    if (normalizedPath === `${prefix}/blog`) return "/blog";
    if (normalizedPath.startsWith(`${prefix}/blog/`)) {
      normalizedPath = normalizedPath.slice(prefix.length);
      break;
    }
  }

  if (normalizedPath === "/blog/content-catagories" || normalizedPath === "/blog/content-categories") {
    return "/content-categories";
  }

  if (normalizedPath === "/blog/resume-guides") return "/content-categories/resume-guides";
  if (normalizedPath === "/blog/resume-examples") return "/content-categories/resume-examples";
  if (normalizedPath === "/blog/cv-maker-guides") return "/content-categories/cv-maker-guides";
  if (normalizedPath === "/blog/career-advice") return "/content-categories/career-advice";
  if (normalizedPath === "/blog/international-careers" || normalizedPath === "/blog/international-career") {
    return "/content-categories/international-career";
  }
  if (normalizedPath === "/blog/cover-letter") return "/content-categories/cover-letter";
  if (
    normalizedPath === "/blog/how-to-write-a-cover-letter" ||
    normalizedPath === "/blog/how-to-write-professional-cover-letter-in-pakistan-2026"
  ) {
    return "/content-categories/cover-letter/how-to-write-a-cover-letter";
  }

  if (!normalizedPath.startsWith("/blog/")) return null;

  const slug = normalizedPath.replace("/blog/", "");
  const guideSlug = legacyGuideSlugAliases.get(slug) || slug;
  const exampleSlug = legacyExampleSlugAliases.get(slug) || slug;

  if (
    resumeGuideArticleRoutes.some((route) => route.slug === guideSlug) ||
    guideSlug === "resume-vs-cv-difference-in-pakistan-2026"
  ) {
    return `/content-categories/resume-guides/${guideSlug}`;
  }

  if (resumeExampleArticleRoutes.some((route) => route.slug === exampleSlug)) {
    return `/content-categories/resume-examples/${exampleSlug}`;
  }

  if (careerAdviceArticles.some((article) => article.slug === slug)) {
    return `/content-categories/career-advice/${slug}`;
  }

  if (internationalCareerArticles.some((article) => article.slug === slug)) {
    return `/content-categories/international-career/${slug}`;
  }

  const coverLetterSlug = legacyCoverLetterSlugAliases.get(slug) || slug;

  if (coverLetterArticles.some((article) => article.slug === coverLetterSlug)) {
    return `/content-categories/cover-letter/${coverLetterSlug}`;
  }

  return null;
}

function AppContent() {
  const location = useLocation();
  const canonicalUrl =
    location.pathname === "/"
      ? "https://www.resumebuilder.pk/"
      : `https://www.resumebuilder.pk${location.pathname}`;

  useEffect(() => {
    let canonicalLink = document.querySelector('link[rel="canonical"]');

    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalLink);
    }

    canonicalLink.setAttribute("href", canonicalUrl);
  }, [canonicalUrl]);

  // Global form state
  const [formData, setFormData] = useState({});

  const user = JSON.parse(localStorage.getItem("user"));

  const isLocal = import.meta.env.DEV;
  const isAdminRoute = location.pathname.startsWith("/admin");
  const legacyContentRedirect = getLegacyContentRedirect(location.pathname);

  if (legacyContentRedirect) {
    return <Navigate to={legacyContentRedirect} replace />;
  }


  return (
    <>
      {!isAdminRoute && <Navbar />}
      <JazzCashReturnNotice />
      <ScrollToTop />
      <Toaster position="top-center" />
      <Routes>
        <Route
          path="/data-elite"
          element={
            <BuilderGuard>
              <DataElite />
            </BuilderGuard>
          }
        />

        <Route
          path="/data-:templateId"
          element={
            <TestPagination
              isEditable={isLocal}
              isLocal={isLocal}
            />
          }
        />

        <Route
          path="/admin"
          element={
            <AdminGuard>
              <AdminDashboard />
            </AdminGuard>
          }
        />
        <Route
          path="/admin/payments"
          element={
            <AdminGuard>
              <AdminDashboard />
            </AdminGuard>
          }
        />
        <Route
          path="/admin/review"
          element={
            <AdminGuard>
              <Navigate to="/admin/reviews" replace />
            </AdminGuard>
          }
        />
        <Route
          path="/admin/pricing-votes"
          element={
            <AdminGuard>
              <AdminDashboard />
            </AdminGuard>
          }
        />
        <Route
          path="/admin/reviews"
          element={
            <AdminGuard>
              <AdminDashboard />
            </AdminGuard>
          }
        />
        <Route
          path="/admin/jobs"
          element={
            <AdminGuard>
              <AdminDashboard />
            </AdminGuard>
          }
        />
        <Route path="/" element={<HomePage />} />
        <Route path="/cv-maker" element={<HomePageCvMaker />} />
        <Route path="/ai-resume-builder" element={<HomePageAiResumeBuilder />} />
        <Route path="/resume-builder" element={<HomePageResumeBuilder />} />
        <Route path="/cover-letter-builder" element={<HomePageCoverLetterBuilder />} />
        <Route path="/cover-letter-examples" element={<CoverLetterExamples />} />
        {/* Unified builder */}
        <Route
          path="/resume/:templateId?"
          element={<ResumeBuilder formData={formData} setFormData={setFormData} />}
        />
        <Route path="/resume-classic" element={<ResumeBuilderQR />} />

        {/* Templates */}
        <Route path="/templates" element={<Templates />} />
        <Route path="/cv-maker/templates" element={<Templates />} />
        <Route path="/ai-resume-builder/templates" element={<Templates />} />
        <Route path="/resume-builder/templates" element={<Templates />} />
        <Route path="/cover-letter-builder/templates" element={<Templates />} />

        <Route path="/features" element={<Features />} />
        <Route path="/cv-maker/features" element={<Features />} />
        <Route path="/ai-resume-builder/features" element={<Features />} />
        <Route path="/resume-builder/features" element={<Features />} />
        <Route path="/cover-letter-builder/features" element={<Features />} />

        {/* Cover letter */}
        <Route path="/cover-letter" element={<CoverLetterPanel />} />
        <Route path="/cv-maker/cover-letter" element={<CoverLetterPanel />} />
        <Route path="/ai-resume-builder/cover-letter" element={<CoverLetterPanel />} />
        <Route path="/resume-builder/cover-letter" element={<CoverLetterPanel />} />
        <Route path="/cover-letter-builder/cover-letter" element={<CoverLetterPanel />} />

        {/* Terms & policies */}
        <Route path="/policies" element={<Policies />} />
        <Route path="/cv-maker/policies" element={<Policies />} />
        <Route path="/ai-resume-builder/policies" element={<Policies />} />
        <Route path="/resume-builder/policies" element={<Policies />} />
        <Route path="/cover-letter-builder/policies" element={<Policies />} />

        {/* Contact */}
        <Route path="/contact" element={<Contact />} />
        <Route path="/cv-maker/contact" element={<Contact />} />
        <Route path="/ai-resume-builder/contact" element={<Contact />} />
        <Route path="/resume-builder/contact" element={<Contact />} />
        <Route path="/cover-letter-builder/contact" element={<Contact />} />

        <Route path="/blog" element={<Blog />} />
        <Route path="/cv-maker/blog" element={<Blog />} />
        <Route path="/ai-resume-builder/blog" element={<Blog />} />
        <Route path="/resume-builder/blog" element={<Blog />} />
        <Route path="/cover-letter-builder/blog" element={<Blog />} />
        <Route path="/content-categories" element={<ContentAndCategories />} />
        <Route path="/content-categories/resume-guides" element={<ResumeGuide />} />
        <Route path="/content-categories/resume-examples" element={<ResumeExamples />} />
        <Route path="/content-categories/cv-maker-guides" element={<CvMakerGuides />} />
        <Route path="/content-categories/cv-maker-guides/:slug" element={<CvMakerGuideArticle />} />
        <Route path="/content-categories/career-advice" element={<CareerAdvice />} />
        <Route path="/content-categories/career-advice/:slug" element={<CareerAdviceArticle />} />
        <Route path="/content-categories/international-career" element={<InternationalCareer />} />
        <Route path="/content-categories/international-career/:slug" element={<InternationalCareerArticle />} />
        <Route path="/content-categories/cover-letter" element={<CoverLetterCategory />} />
        <Route
          path="/content-categories/cover-letter/how-to-write-a-cover-letter"
          element={<HowToWriteCoverLetter />}
        />
        <Route path="/content-categories/cover-letter/:slug" element={<CoverLetterArticle />} />
        {resumeGuideArticleRoutes.map(({ slug, component: Component }) => (
          <Route
            key={`resume-guide-${slug}`}
            path={`/content-categories/resume-guides/${slug}`}
            element={<Component />}
          />
        ))}
        {resumeExampleArticleRoutes.map(({ slug, component: Component }) => (
          <Route
            key={`resume-example-${slug}`}
            path={`/content-categories/resume-examples/${slug}`}
            element={<Component />}
          />
        ))}
        <Route path="/content-categories/resume-guides/:slug" element={<BlogPost />} />
        <Route path="/blog/content-categories" element={<ContentAndCategories />} />
        <Route path="/cv-maker/blog/content-categories" element={<ContentAndCategories />} />
        <Route path="/ai-resume-builder/blog/content-categories" element={<ContentAndCategories />} />
        <Route path="/resume-builder/blog/content-categories" element={<ContentAndCategories />} />
        <Route path="/cover-letter-builder/blog/content-categories" element={<ContentAndCategories />} />
        <Route path="/blog/content-catagories" element={<Navigate to="/blog/content-categories" replace />} />
        <Route path="/cv-maker/blog/content-catagories" element={<Navigate to="/cv-maker/blog/content-categories" replace />} />
        <Route path="/ai-resume-builder/blog/content-catagories" element={<Navigate to="/ai-resume-builder/blog/content-categories" replace />} />
        <Route path="/resume-builder/blog/content-catagories" element={<Navigate to="/resume-builder/blog/content-categories" replace />} />
        <Route path="/cover-letter-builder/blog/content-catagories" element={<Navigate to="/cover-letter-builder/blog/content-categories" replace />} />
        <Route path="/blog/resume-guides" element={<ResumeGuide />} />
        <Route path="/cv-maker/blog/resume-guides" element={<ResumeGuide />} />
        <Route path="/ai-resume-builder/blog/resume-guides" element={<ResumeGuide />} />
        <Route path="/resume-builder/blog/resume-guides" element={<ResumeGuide />} />
        <Route path="/cover-letter-builder/blog/resume-guides" element={<ResumeGuide />} />
        <Route path="/blog/resume-examples" element={<ResumeExamples />} />
        <Route path="/cv-maker/blog/resume-examples" element={<ResumeExamples />} />
        <Route path="/ai-resume-builder/blog/resume-examples" element={<ResumeExamples />} />
        <Route path="/resume-builder/blog/resume-examples" element={<ResumeExamples />} />
        <Route path="/cover-letter-builder/blog/resume-examples" element={<ResumeExamples />} />
        <Route
          path="/blog/best-cv-format-for-freshers-in-pakistan-2026"
          element={<BestCvFormatForFreshers />}
        />
        <Route
          path="/cv-maker/blog/best-cv-format-for-freshers-in-pakistan-2026"
          element={<BestCvFormatForFreshers />}
        />
        <Route
          path="/ai-resume-builder/blog/best-cv-format-for-freshers-in-pakistan-2026"
          element={<BestCvFormatForFreshers />}
        />
        <Route
          path="/resume-builder/blog/best-cv-format-for-freshers-in-pakistan-2026"
          element={<BestCvFormatForFreshers />}
        />
        <Route
          path="/cover-letter-builder/blog/best-cv-format-for-freshers-in-pakistan-2026"
          element={<BestCvFormatForFreshers />}
        />
        <Route
          path="/blog/how-to-make-ats-friendly-resume-in-pakistan-2026"
          element={<HowToMakeAtsFriendlyResume />}
        />
        <Route
          path="/cv-maker/blog/how-to-make-ats-friendly-resume-in-pakistan-2026"
          element={<HowToMakeAtsFriendlyResume />}
        />
        <Route
          path="/ai-resume-builder/blog/how-to-make-ats-friendly-resume-in-pakistan-2026"
          element={<HowToMakeAtsFriendlyResume />}
        />
        <Route
          path="/resume-builder/blog/how-to-make-ats-friendly-resume-in-pakistan-2026"
          element={<HowToMakeAtsFriendlyResume />}
        />
        <Route
          path="/cover-letter-builder/blog/how-to-make-ats-friendly-resume-in-pakistan-2026"
          element={<HowToMakeAtsFriendlyResume />}
        />
        <Route
          path="/blog/software-engineer-resume-example-2026"
          element={<SoftwareEngineerResume2026 />}
        />
        <Route
          path="/cv-maker/blog/software-engineer-resume-example-2026"
          element={<SoftwareEngineerResume2026 />}
        />
        <Route
          path="/ai-resume-builder/blog/software-engineer-resume-example-2026"
          element={<SoftwareEngineerResume2026 />}
        />
        <Route
          path="/resume-builder/blog/software-engineer-resume-example-2026"
          element={<SoftwareEngineerResume2026 />}
        />
        <Route
          path="/cover-letter-builder/blog/software-engineer-resume-example-2026"
          element={<SoftwareEngineerResume2026 />}
        />
        <Route
          path="/blog/accountant-resume-example-2026"
          element={<AccountantResume2026 />}
        />
        <Route
          path="/cv-maker/blog/accountant-resume-example-2026"
          element={<AccountantResume2026 />}
        />
        <Route
          path="/ai-resume-builder/blog/accountant-resume-example-2026"
          element={<AccountantResume2026 />}
        />
        <Route
          path="/resume-builder/blog/accountant-resume-example-2026"
          element={<AccountantResume2026 />}
        />
        <Route
          path="/cover-letter-builder/blog/accountant-resume-example-2026"
          element={<AccountantResume2026 />}
        />
        <Route
          path="/blog/teacher-resume-example-2026"
          element={<TeacherResume2026 />}
        />
        <Route
          path="/cv-maker/blog/teacher-resume-example-2026"
          element={<TeacherResume2026 />}
        />
        <Route
          path="/ai-resume-builder/blog/teacher-resume-example-2026"
          element={<TeacherResume2026 />}
        />
        <Route
          path="/resume-builder/blog/teacher-resume-example-2026"
          element={<TeacherResume2026 />}
        />
        <Route
          path="/cover-letter-builder/blog/teacher-resume-example-2026"
          element={<TeacherResume2026 />}
        />
        <Route
          path="/blog/sales-executive-resume-example-2026"
          element={<SalesExecutiveResume2026 />}
        />
        <Route
          path="/cv-maker/blog/sales-executive-resume-example-2026"
          element={<SalesExecutiveResume2026 />}
        />
        <Route
          path="/ai-resume-builder/blog/sales-executive-resume-example-2026"
          element={<SalesExecutiveResume2026 />}
        />
        <Route
          path="/resume-builder/blog/sales-executive-resume-example-2026"
          element={<SalesExecutiveResume2026 />}
        />
        <Route
          path="/cover-letter-builder/blog/sales-executive-resume-example-2026"
          element={<SalesExecutiveResume2026 />}
        />
        <Route
          path="/blog/graphic-designer-resume-example-2026"
          element={<GraphicDesignerResume2026 />}
        />
        <Route
          path="/cv-maker/blog/graphic-designer-resume-example-2026"
          element={<GraphicDesignerResume2026 />}
        />
        <Route
          path="/ai-resume-builder/blog/graphic-designer-resume-example-2026"
          element={<GraphicDesignerResume2026 />}
        />
        <Route
          path="/resume-builder/blog/graphic-designer-resume-example-2026"
          element={<GraphicDesignerResume2026 />}
        />
        <Route
          path="/cover-letter-builder/blog/graphic-designer-resume-example-2026"
          element={<GraphicDesignerResume2026 />}
        />
        <Route
          path="/blog/customer-service-representative-resume-example-2026"
          element={<CustomerServiceResume2026 />}
        />
        <Route
          path="/cv-maker/blog/customer-service-representative-resume-example-2026"
          element={<CustomerServiceResume2026 />}
        />
        <Route
          path="/ai-resume-builder/blog/customer-service-representative-resume-example-2026"
          element={<CustomerServiceResume2026 />}
        />
        <Route
          path="/resume-builder/blog/customer-service-representative-resume-example-2026"
          element={<CustomerServiceResume2026 />}
        />
        <Route
          path="/cover-letter-builder/blog/customer-service-representative-resume-example-2026"
          element={<CustomerServiceResume2026 />}
        />
        <Route
          path="/blog/hr-manager-resume-example-2026"
          element={<HrManagerResume2026 />}
        />
        <Route
          path="/cv-maker/blog/hr-manager-resume-example-2026"
          element={<HrManagerResume2026 />}
        />
        <Route
          path="/ai-resume-builder/blog/hr-manager-resume-example-2026"
          element={<HrManagerResume2026 />}
        />
        <Route
          path="/resume-builder/blog/hr-manager-resume-example-2026"
          element={<HrManagerResume2026 />}
        />
        <Route
          path="/cover-letter-builder/blog/hr-manager-resume-example-2026"
          element={<HrManagerResume2026 />}
        />
        <Route
          path="/blog/textile-merchandiser-resume-example-2026"
          element={<TextileMerchandiserResume2026 />}
        />
        <Route
          path="/cv-maker/blog/textile-merchandiser-resume-example-2026"
          element={<TextileMerchandiserResume2026 />}
        />
        <Route
          path="/ai-resume-builder/blog/textile-merchandiser-resume-example-2026"
          element={<TextileMerchandiserResume2026 />}
        />
        <Route
          path="/resume-builder/blog/textile-merchandiser-resume-example-2026"
          element={<TextileMerchandiserResume2026 />}
        />
        <Route
          path="/cover-letter-builder/blog/textile-merchandiser-resume-example-2026"
          element={<TextileMerchandiserResume2026 />}
        />
        <Route
          path="/blog/production-manager-resume-example-2026"
          element={<ProductionManagerResume2026 />}
        />
        <Route
          path="/cv-maker/blog/production-manager-resume-example-2026"
          element={<ProductionManagerResume2026 />}
        />
        <Route
          path="/ai-resume-builder/blog/production-manager-resume-example-2026"
          element={<ProductionManagerResume2026 />}
        />
        <Route
          path="/resume-builder/blog/production-manager-resume-example-2026"
          element={<ProductionManagerResume2026 />}
        />
        <Route
          path="/cover-letter-builder/blog/production-manager-resume-example-2026"
          element={<ProductionManagerResume2026 />}
        />
        <Route
          path="/blog/data-entry-operator-resume-example-2026"
          element={<DataEntryOperatorResume2026 />}
        />
        <Route
          path="/cv-maker/blog/data-entry-operator-resume-example-2026"
          element={<DataEntryOperatorResume2026 />}
        />
        <Route
          path="/ai-resume-builder/blog/data-entry-operator-resume-example-2026"
          element={<DataEntryOperatorResume2026 />}
        />
        <Route
          path="/resume-builder/blog/data-entry-operator-resume-example-2026"
          element={<DataEntryOperatorResume2026 />}
        />
        <Route
          path="/cover-letter-builder/blog/data-entry-operator-resume-example-2026"
          element={<DataEntryOperatorResume2026 />}
        />
        <Route
          path="/blog/bank-job-cv-format-in-pakistan-2026"
          element={<BankJobCvFormatPakistan2026 />}
        />
        <Route
          path="/cv-maker/blog/bank-job-cv-format-in-pakistan-2026"
          element={<BankJobCvFormatPakistan2026 />}
        />
        <Route
          path="/ai-resume-builder/blog/bank-job-cv-format-in-pakistan-2026"
          element={<BankJobCvFormatPakistan2026 />}
        />
        <Route
          path="/resume-builder/blog/bank-job-cv-format-in-pakistan-2026"
          element={<BankJobCvFormatPakistan2026 />}
        />
        <Route
          path="/cover-letter-builder/blog/bank-job-cv-format-in-pakistan-2026"
          element={<BankJobCvFormatPakistan2026 />}
        />
        <Route
          path="/blog/how-to-write-work-experience-on-a-resume"
          element={<HowToWriteWorkExperienceResume />}
        />
        <Route
          path="/cv-maker/blog/how-to-write-work-experience-on-a-resume"
          element={<HowToWriteWorkExperienceResume />}
        />
        <Route
          path="/ai-resume-builder/blog/how-to-write-work-experience-on-a-resume"
          element={<HowToWriteWorkExperienceResume />}
        />
        <Route
          path="/resume-builder/blog/how-to-write-work-experience-on-a-resume"
          element={<HowToWriteWorkExperienceResume />}
        />
        <Route
          path="/cover-letter-builder/blog/how-to-write-work-experience-on-a-resume"
          element={<HowToWriteWorkExperienceResume />}
        />
        <Route
          path="/blog/best-skills-for-a-resume-2026"
          element={<BestSkillsForResume2026 />}
        />
        <Route
          path="/cv-maker/blog/best-skills-for-a-resume-2026"
          element={<BestSkillsForResume2026 />}
        />
        <Route
          path="/ai-resume-builder/blog/best-skills-for-a-resume-2026"
          element={<BestSkillsForResume2026 />}
        />
        <Route
          path="/resume-builder/blog/best-skills-for-a-resume-2026"
          element={<BestSkillsForResume2026 />}
        />
        <Route
          path="/cover-letter-builder/blog/best-skills-for-a-resume-2026"
          element={<BestSkillsForResume2026 />}
        />
        <Route
          path="/blog/how-to-write-a-professional-summary"
          element={<HowToWriteProfessionalSummary />}
        />
        <Route
          path="/cv-maker/blog/how-to-write-a-professional-summary"
          element={<HowToWriteProfessionalSummary />}
        />
        <Route
          path="/ai-resume-builder/blog/how-to-write-a-professional-summary"
          element={<HowToWriteProfessionalSummary />}
        />
        <Route
          path="/resume-builder/blog/how-to-write-a-professional-summary"
          element={<HowToWriteProfessionalSummary />}
        />
        <Route
          path="/cover-letter-builder/blog/how-to-write-a-professional-summary"
          element={<HowToWriteProfessionalSummary />}
        />
        <Route
          path="/blog/ats-resume-guide"
          element={<AtsResumeGuide />}
        />
        <Route
          path="/cv-maker/blog/ats-resume-guide"
          element={<AtsResumeGuide />}
        />
        <Route
          path="/ai-resume-builder/blog/ats-resume-guide"
          element={<AtsResumeGuide />}
        />
        <Route
          path="/resume-builder/blog/ats-resume-guide"
          element={<AtsResumeGuide />}
        />
        <Route
          path="/cover-letter-builder/blog/ats-resume-guide"
          element={<AtsResumeGuide />}
        />
        <Route
          path="/blog/resume-mistakes-to-avoid"
          element={<ResumeMistakesToAvoid2026 />}
        />
        <Route
          path="/cv-maker/blog/resume-mistakes-to-avoid"
          element={<ResumeMistakesToAvoid2026 />}
        />
        <Route
          path="/ai-resume-builder/blog/resume-mistakes-to-avoid"
          element={<ResumeMistakesToAvoid2026 />}
        />
        <Route
          path="/resume-builder/blog/resume-mistakes-to-avoid"
          element={<ResumeMistakesToAvoid2026 />}
        />
        <Route
          path="/cover-letter-builder/blog/resume-mistakes-to-avoid"
          element={<ResumeMistakesToAvoid2026 />}
        />
        <Route
          path="/blog/how-to-write-achievements-on-a-resume"
          element={<HowToWriteAchievementsResume />}
        />
        <Route
          path="/cv-maker/blog/how-to-write-achievements-on-a-resume"
          element={<HowToWriteAchievementsResume />}
        />
        <Route
          path="/ai-resume-builder/blog/how-to-write-achievements-on-a-resume"
          element={<HowToWriteAchievementsResume />}
        />
        <Route
          path="/resume-builder/blog/how-to-write-achievements-on-a-resume"
          element={<HowToWriteAchievementsResume />}
        />
        <Route
          path="/cover-letter-builder/blog/how-to-write-achievements-on-a-resume"
          element={<HowToWriteAchievementsResume />}
        />
        <Route
          path="/blog/one-page-vs-two-page-resume"
          element={<OnePageVsTwoPageResume />}
        />
        <Route
          path="/cv-maker/blog/one-page-vs-two-page-resume"
          element={<OnePageVsTwoPageResume />}
        />
        <Route
          path="/ai-resume-builder/blog/one-page-vs-two-page-resume"
          element={<OnePageVsTwoPageResume />}
        />
        <Route
          path="/resume-builder/blog/one-page-vs-two-page-resume"
          element={<OnePageVsTwoPageResume />}
        />
        <Route
          path="/cover-letter-builder/blog/one-page-vs-two-page-resume"
          element={<OnePageVsTwoPageResume />}
        />
        <Route
          path="/blog/resume-checklist-before-applying"
          element={<ResumeChecklistBeforeApplying />}
        />
        <Route
          path="/cv-maker/blog/resume-checklist-before-applying"
          element={<ResumeChecklistBeforeApplying />}
        />
        <Route
          path="/ai-resume-builder/blog/resume-checklist-before-applying"
          element={<ResumeChecklistBeforeApplying />}
        />
        <Route
          path="/resume-builder/blog/resume-checklist-before-applying"
          element={<ResumeChecklistBeforeApplying />}
        />
        <Route
          path="/cover-letter-builder/blog/resume-checklist-before-applying"
          element={<ResumeChecklistBeforeApplying />}
        />
        <Route
          path="/blog/how-to-write-a-cover-letter"
          element={<HowToWriteCoverLetter />}
        />
        <Route
          path="/cv-maker/blog/how-to-write-a-cover-letter"
          element={<HowToWriteCoverLetter />}
        />
        <Route
          path="/ai-resume-builder/blog/how-to-write-a-cover-letter"
          element={<HowToWriteCoverLetter />}
        />
        <Route
          path="/resume-builder/blog/how-to-write-a-cover-letter"
          element={<HowToWriteCoverLetter />}
        />
        <Route
          path="/cover-letter-builder/blog/how-to-write-a-cover-letter"
          element={<HowToWriteCoverLetter />}
        />
        <Route
          path="/blog/ats-keywords-for-resumes"
          element={<AtsKeywordsForResumes />}
        />
        <Route
          path="/cv-maker/blog/ats-keywords-for-resumes"
          element={<AtsKeywordsForResumes />}
        />
        <Route
          path="/ai-resume-builder/blog/ats-keywords-for-resumes"
          element={<AtsKeywordsForResumes />}
        />
        <Route
          path="/resume-builder/blog/ats-keywords-for-resumes"
          element={<AtsKeywordsForResumes />}
        />
        <Route
          path="/cover-letter-builder/blog/ats-keywords-for-resumes"
          element={<AtsKeywordsForResumes />}
        />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/cv-maker/blog/:slug" element={<BlogPost />} />
        <Route path="/ai-resume-builder/blog/:slug" element={<BlogPost />} />
        <Route path="/resume-builder/blog/:slug" element={<BlogPost />} />
        <Route path="/cover-letter-builder/blog/:slug" element={<BlogPost />} />
        <Route path="/pricing" element={<Pricing />} />

        {/* ✅ PUBLIC REVIEWS PAGE */}
        <Route path="/reviews" element={<ReviewsPage />} />

        {/* Preview */}
        <Route
          path="/preview-classic"
          element={<PreviewPanelQRPage formData={formData} />}
        />

        <Route path="/clean-professional" element={<CleanProfessional />} />
        <Route path="/creative-bold" element={<CreativeBold />} />
        <Route path="/minimal-accent" element={<MinimalAccent />} />
        <Route path="/elegant-classic" element={<ElegantClassic />} />
        <Route path="/medical-elites" element={<MedicalElites />} />
        <Route path="/engineer-elites" element={<EngineerElites />} />
        <Route path="/soft-tech" element={<SoftTech />} />
        <Route path="/free-basic" element={<FreeBasic />} />
        <Route path="/royal-designer" element={<Navigate to="/templates" replace />} />
        <Route path="/neoedge-pro" element={<Navigate to="/templates" replace />} />
        <Route path="/neoEdge-pro" element={<Navigate to="/templates" replace />} />
        <Route path="/test-pagination" element={<Navigate to="/templates" replace />} />
        <Route path="/florence-classic" element={<FlorenceClassic />} />
        <Route path="/reference-document" element={<ReferenceDocument />} />


        <Route path="/engineer-prime" element={<EngineerPrime />} />
        <Route path="/aviation-pro" element={<AviationPro />} />
        <Route path="/bank-job" element={<BankJob />} />
        <Route path="/bank-job-clean" element={<BankJobClean />} />
        <Route path="/bank-job-clean-without-profile-image" element={<BankJobCleanNoPhoto />} />
        <Route path="/web2-community-manager-with-photo" element={<Web2CommunityManagerPhoto />} />
        <Route path="/web3-senior-community-manager" element={<Web3SeniorCommunityManager />} />
        <Route path="/web2-community-manager" element={<Web2CommunityManager />} />
        <Route path="/production-manager" element={<ProductionManager />} />
        <Route path="/teacher-elite" element={<TeacherElite />} />
        <Route path="/coverletter" element={<CoverLetterPage />} />
        <Route path="/cv-maker/coverletter" element={<CoverLetterPage />} />
        <Route path="/ai-resume-builder/coverletter" element={<CoverLetterPage />} />
        <Route path="/resume-builder/coverletter" element={<CoverLetterPage />} />
        <Route path="/cover-letter-builder/coverletter" element={<CoverLetterPage />} />
        <Route path="/coverletter-generator" element={<CoverLetterPanel />} />
        <Route path="/job-search-lab" element={<JobSearchLab />} />
        <Route path="/job-api-lab"  element={<JobApiLab />}/>
        <Route path="/employers/post-job" element={<JobPost />}/>
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
}

export default function App() {
  return <AppContent />;
}
