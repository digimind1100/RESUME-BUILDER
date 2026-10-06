import React from "react";
import "./Watermark.css";
import logo from "../assets/templatelogo.png";

export default function Watermark({ show, text }) {
  if (!show) return null;

  return (
    <div className="resume-watermark">
      {text ? <span>{text}</span> : <img src={logo} alt="Watermark Logo" />}
    </div>
  );
}
