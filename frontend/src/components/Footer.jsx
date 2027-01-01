// src/components/Footer.jsx
import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* ---- Brand Section ---- */}
        <div className="footer-section brand">
          <h2 className="footer-logo">ResumeBuilder</h2>
          <p className="footer-about">
            Build stunning, professional resumes and cover letters in minutes using our AI-powered tools.
          </p>
        </div>

        {/* ---- Quick Links ---- */}
        <div className="footer-section">
          <h3 className="footer-title">Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/resume-builder">Resume Builder</a></li>
            <li><a href="/cover-letter">Cover Letter</a></li>
            <li><a href="/pricing">Features</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        {/* ---- Resources ---- */}
        <div className="footer-section">
          <h3 className="footer-title">Resources</h3>
          <ul>
            <li><a href="/faq">FAQ</a></li>
            <li><a href="/blog">Blog</a></li>
            <li><a href="/templates">Templates</a></li>
            <li><a href="/support">Support</a></li>
          </ul>
        </div>

        {/* ---- Social + Contact ---- */}
        <div className="footer-section">
          <h3 className="footer-title">Connect</h3>
          <p className="footer-social-message">
            Follow us for the latest resume templates and job opportunities, and be among the first to discover new designs and fresh openings.
          </p>
          <div className="footer-social">
            
            <a
  href="https://facebook.com/ResumeBuilderPK"
  target="_blank"
  rel="noopener noreferrer"
  className="footer-social-link"
  aria-label="ResumeBuilder Facebook Page"
>
  <i className="fab fa-facebook-f"></i>
</a>
            
            <a
              href="https://x.com/ResumeBuilderPK"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="ResumeBuilder on X"
            >
              <svg
                className="footer-x-icon"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fill="currentColor"
                  d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
                />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/company/resumebuilderpk/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="ResumeBuilder on LinkedIn"
            >
              <i className="fab fa-linkedin-in"></i>
            </a>
            <a
              href="https://www.instagram.com/resumebuilderpk/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="ResumeBuilder on Instagram"
            >
              <i className="fab fa-instagram"></i>
            </a>
            <a
              href="https://www.youtube.com/@ResumeBuilderPro"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="ResumeBuilder on YouTube"
            >
              <i className="fab fa-youtube"></i>
            </a>
          </div>
          <p className="footer-contact">
            <span
              dangerouslySetInnerHTML={{
                __html: '<!--email_off--><a href="mailto:support@resumebuilder.pk">support@resumebuilder.pk</a><!--/email_off-->',
              }}
            />
          </p>
        </div>
      </div>

      {/* ---- Bottom Bar ---- */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} ResumeBuilder. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
