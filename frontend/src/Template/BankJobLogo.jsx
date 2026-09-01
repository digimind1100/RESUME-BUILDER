import React from "react";
import "./BankJobLogo.css";

export default function BankJobLogo({ className = "" }) {
  return (
    <div className={`${className} bank-job-logo-mark`} role="img" aria-label="Bank">
      <span className="bank-job-logo-roof" />
      <span className="bank-job-logo-arrow" />
      <span className="bank-job-logo-bar bank-job-logo-bar--one" />
      <span className="bank-job-logo-bar bank-job-logo-bar--two" />
      <span className="bank-job-logo-bar bank-job-logo-bar--three" />
      <span className="bank-job-logo-bar bank-job-logo-bar--four" />
      <span className="bank-job-logo-curve" />
      <span className="bank-job-logo-coin" />
      <span className="bank-job-logo-base" />
      <span className="bank-job-logo-word">BANK</span>
    </div>
  );
}
