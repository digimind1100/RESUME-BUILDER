import React, { useEffect, useState } from "react";
import { apiUrl } from "../api/apiBase";
import "./Contact.css";

const getCountryCodeFromGeoData = (data) => {
  const detectedCountry =
    data?.country_code ||
    data?.countryCode ||
    data?.country;

  if (detectedCountry) {
    return String(detectedCountry).toUpperCase();
  }

  if (
    data?.country_name === "Pakistan" ||
    data?.countryName === "Pakistan" ||
    data?.timezone === "Asia/Karachi" ||
    data?.currency === "PKR"
  ) {
    return "PK";
  }

  return "";
};

export default function Contact() {
  const [countryCode, setCountryCode] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const isPakistanVisitor = countryCode === "PK";

  useEffect(() => {
    const controller = new AbortController();
    const geoEndpoints = [
      "https://ipapi.co/json/",
      "https://ipwho.is/",
    ];

    const detectCountry = async () => {
      for (const endpoint of geoEndpoints) {
        try {
          const response = await fetch(endpoint, {
            signal: controller.signal,
          });

          if (!response.ok) continue;

          const data = await response.json();
          const detectedCountry = getCountryCodeFromGeoData(data);

          if (detectedCountry) {
            setCountryCode(detectedCountry);
            return;
          }
        } catch (error) {
          if (error.name === "AbortError") return;

          console.warn("Country detection failed:", error);
        }
      }
    };

    detectCountry();

    return () => controller.abort();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);

    try {
      const response = await fetch(apiUrl("contact"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json().catch(() => null);

      if (response.ok) {
        alert("Message sent successfully!");
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        });
      } else {
        alert(
          data?.error || data?.message ||
          `Failed to send message (HTTP ${response.status}). Please try again later.`
        );
      }
    } catch {
      alert("Unable to reach the contact service. Please try again later or email contact@resumebuilder.pk.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page">
      <div className="contact-container">
        <h1 className="contact-title">Contact Us</h1>

        <p className="contact-description">
          If you have any questions, payment issues, refund requests, or need
          technical support, please contact us using the form.
        </p>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Subject</label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Message</label>
            <textarea
              name="message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <button type="submit" className="contact-btn" disabled={loading}>
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>

        {isPakistanVisitor && (
          <div className="contact-info-box">
            <h3>Business Information</h3>
            <p><strong>Business Name:</strong> Resume Builder</p>
            <p><strong>Business Type:</strong> Sole Proprietor</p>
            <p><strong>Email:</strong> contact@resumebuilder.pk</p>
            <p><strong>Phone:</strong> +92-318-2899723</p>
            <p>
              <strong>Address:</strong> Gulshan-e-Iqbal, Karachi, Pakistan
            </p>
            <p><strong>Support Hours:</strong> Monday - Saturday, 10:00 AM - 6:00 PM (PKT)</p>
          </div>
        )}
      </div>
    </div>
  );
}
