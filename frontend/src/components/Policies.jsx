import React from "react";
import "./Policies.css";

const POLICY_EMAIL_HTML = "<!--email_off-->suhz1100@gmail.com<!--/email_off-->";
const POLICY_EMAIL_LINK_HTML =
  '<!--email_off--><a href="mailto:suhz1100@gmail.com">suhz1100@gmail.com</a><!--/email_off-->';

export default function Policies() {
  return (
    <div className="policies-page">
      <div className="policies-container">
        <h1 className="policies-title">Policies</h1>

        {/* Privacy Policy */}
        <section className="policy-section">
          <h2>Privacy Policy</h2>

          <p>
            Resume Builder respects your privacy and is committed to protecting your
            personal information. This Privacy Policy explains how we collect, use,
            and safeguard your data when you use our Resume Builder platform.
          </p>

          <h4>Information We Collect</h4>
          <ul>
            <li>Full name, email address, and phone number</li>
            <li>Account login details</li>
            <li>Resume and cover letter information entered by you</li>
            <li>Downloaded resume PDF copies, only when you give consent</li>
            <li>Subscription and payment status</li>
            <li>Technical information such as IP address and browser type</li>
          </ul>

          <h4>Payment Security</h4>
          <p>
            We do not store any card, wallet, or banking details. All payments are
            processed securely through third-party payment gateways such as PayFast.
          </p>

          <h4>Data Storage</h4>
          <p>
            Resume Builder stores resume and cover letter data locally in your browser
            using localStorage technology. If you create an account, save your resume,
            or agree to let us keep a downloaded PDF copy, we may store that resume
            information securely in our database to provide your account features,
            download history, support, and service improvement.
          </p>

          <h4>Downloaded PDF Consent</h4>
          <p>
            When you download a resume PDF, we may ask for your consent to keep a copy
            of the downloaded PDF. These copies may be used to understand template
            quality, improve formatting, fix download issues, and plan future Resume
            Builder features. With your consent, your resume PDF may also help us
            understand your skills, experience, and career goals so we can prepare
            future services that may recommend more relevant job opportunities,
            career support, and hiring connections. We do not guarantee employment,
            and we do not use downloaded PDF copies for public display, resale, or
            sharing with employers without your permission.
          </p>

          <h4>How We Use Resume Data</h4>
          <p>
            We may use saved resume data, download activity, template selection, and
            consented PDF copies to improve our resume builder, develop better
            templates, identify formatting problems, provide customer support, and
            understand which features are most useful to users. We may also use this
            information to develop future job-search and career-support services
            designed to help users find better job opportunities.
          </p>

          <h4>Analytics & Cookies</h4>
          <p>
            We use cookies and Google Analytics to analyze website traffic and improve
            user experience. You may disable cookies in your browser settings.
          </p>

          <h4>Marketing Communication</h4>
          <p>
            In the future, we may send promotional emails, updates, or special offers
            to users who voluntarily provide their email addresses. You may unsubscribe
            at any time.
          </p>

          <h4>AI-Generated Content</h4>
          <p>
            Our platform uses artificial intelligence to generate resume content,
            work experience suggestions, skills, and cover letters. Users are
            responsible for reviewing and verifying generated content before use.
          </p>

          <h4>Refund Reference</h4>
          <p>
            Refunds are not allowed after premium features are used or digital content
            is downloaded, except in cases of verified duplicate payment or technical
            issues preventing service access.
          </p>

          <p>
            If you have any privacy-related questions, please contact us at
            <strong dangerouslySetInnerHTML={{ __html: POLICY_EMAIL_LINK_HTML }} /> or call
            <strong> 0318-2899723 </strong>.
          </p>
        </section>
        {/* Terms & Conditions */}
        <section className="policy-section">
          <h2>Terms & Conditions</h2>

          <p>
            Welcome to Resume Builder. By accessing or using our website and services,
            you agree to be bound by the following Terms & Conditions. If you do not
            agree, please do not use our services.
          </p>

          <h4>1. Service Description</h4>
          <p>
            Resume Builder provides an online platform that allows users to create,
            edit, and download resumes and cover letters. Our services include AI-based
            suggestions for work experience, skills, and cover letters, as well as PDF
            download functionality.
          </p>

          <h4>2. Free & Premium Access</h4>
          <p>
            We offer a free plan with access to limited templates. Premium access is
            available for a one-time payment of Rs 599, which grants access to all
            premium features and templates for 30 days from the date of purchase.
          </p>

          <h4>3. Payments</h4>
          <p>
            All payments are processed securely through third-party payment gateways.
            Resume Builder does not store debit/credit card or banking details.
          </p>

          <h4>4. Refund Policy</h4>
          <p>
            Refunds are not allowed after premium features have been used or digital
            content has been downloaded. Refunds are only applicable in cases of:
          </p>
          <ul>
            <li>Verified duplicate payment (with proof)</li>
            <li>Technical issues preventing access to premium features</li>
          </ul>
          <p>
            Approved duplicate refunds will be processed on the same day.
          </p>

          <h4>5. User Responsibility</h4>
          <p>
            Users are responsible for ensuring that the information entered into their
            resume or cover letter is accurate and truthful. Resume Builder is not
            responsible for any consequences resulting from incorrect or misleading
            information provided by users.
          </p>

          <h4>6. AI-Generated Content Disclaimer</h4>
          <p>
            Our platform uses artificial intelligence to generate resume content,
            skills, work experience descriptions, and cover letters. Users must review
            and verify all AI-generated content before using it for job applications.
          </p>

          <h4>7. Account & Access</h4>
          <p>
            Users must not misuse the platform, attempt unauthorized access, or engage
            in fraudulent activities. We reserve the right to suspend or terminate
            access if misuse is detected.
          </p>

          <h4>8. Limitation of Liability</h4>
          <p>
            Resume Builder shall not be held liable for job outcomes, hiring decisions,
            or any direct or indirect damages arising from the use of our platform.
          </p>

          <h4>9. Changes to Terms</h4>
          <p>
            We may update these Terms & Conditions at any time. Continued use of the
            platform after updates constitutes acceptance of the revised terms.
          </p>

          <p>
            For any questions regarding these Terms & Conditions, contact us at
            <strong dangerouslySetInnerHTML={{ __html: POLICY_EMAIL_HTML }} /> or call
            <strong> 0318-2899723 </strong>.
          </p>
        </section>

        {/* Refund & Return Policy */}
        <section className="policy-section">
          <h2>Refund & Return Policy</h2>

          <p>
            Resume Builder provides digital services and downloadable content.
            As our products are non-tangible and delivered instantly online,
            we do not offer general refunds once premium features have been used
            or digital files have been downloaded.
          </p>

          <h4>1. No Refund After Usage</h4>
          <p>
            Once a user has accessed premium features or downloaded premium
            resume/cover letter templates, the payment is considered final
            and non-refundable.
          </p>

          <h4>2. Duplicate Payment</h4>
          <p>
            If a user is charged more than once for the same transaction,
            a refund will be issued for the duplicate payment upon verification.
            Proof of duplicate transaction must be provided.
          </p>
          <p>
            Approved duplicate refunds will be processed on the same day.
          </p>

          <h4>3. Technical Issues</h4>
          <p>
            If a verified technical issue prevents access to premium features
            after successful payment, users must contact us immediately.
            If the issue cannot be resolved, a refund may be issued.
          </p>

          <h4>4. Non-Refundable Cases</h4>
          <ul>
            <li>Change of mind after purchase</li>
            <li>Lack of usage after purchase</li>
            <li>Failure to cancel before using premium features</li>
            <li>Dissatisfaction after downloading digital content</li>
          </ul>

          <h4>5. Refund Process</h4>
          <p>
            To request a refund for eligible cases, contact us at
            <strong dangerouslySetInnerHTML={{ __html: POLICY_EMAIL_HTML }} /> with your payment details
            and transaction proof.
          </p>

          <p>
            We reserve the right to review and approve refund requests
            based on the conditions stated above.
          </p>
        </section>
        {/* Services Policy */}
        <section className="policy-section">
          <h2>Services Policy</h2>

          <p>
            Resume Builder is a digital online platform that provides resume and
            cover letter creation services. All services are delivered electronically
            through our website. We do not sell or ship any physical products.
          </p>

          <h4>1. Resume Building Service</h4>
          <p>
            Users can create, edit, and customize resumes using our online resume
            builder tool. Free users have access to limited templates, while premium
            users gain access to all available templates and features.
          </p>

          <h4>2. AI-Powered Features</h4>
          <p>
            Our platform provides AI-based suggestions for:
          </p>
          <ul>
            <li>Work experience descriptions</li>
            <li>Professional skills</li>
            <li>Cover letter generation</li>
          </ul>
          <p>
            AI-generated content is provided as assistance only. Users are responsible
            for reviewing and verifying the content before use.
          </p>

          <h4>3. PDF Downloads</h4>
          <p>
            Users can download their resumes and cover letters in PDF format.
            Access to premium templates and downloads is available for 30 days
            after successful payment of the premium fee.
          </p>

          <h4>4. Downloaded PDF Copies</h4>
          <p>
            If a user gives consent, Resume Builder may keep a copy of the downloaded
            resume PDF for service improvement, formatting review, support, and future
            feature planning. Consented PDF copies may also help us prepare upcoming
            services that can suggest relevant job opportunities or career support
            based on the user's skills and experience. Users should only enter
            information they are comfortable saving in their account or downloaded PDF.
          </p>

          <h4>5. Premium Access Duration</h4>
          <p>
            Premium access is granted for 30 days from the date of payment.
            After 30 days, premium access will expire unless renewed.
          </p>

          <h4>6. Service Availability</h4>
          <p>
            We aim to keep our platform available at all times. However, we do not
            guarantee uninterrupted or error-free access due to maintenance,
            technical issues, or circumstances beyond our control.
          </p>

          <h4>7. No Physical Delivery</h4>
          <p>
            All services and digital products are delivered instantly online.
            No physical shipping or courier service is involved.
          </p>

        </section>
      </div>
    </div>
  );
}
