import React, { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useAuth } from "../../context/AuthContext";
import { grantReviewAccess } from "../../utils/reviewAccess";
import { MIN_REVIEW_LENGTH, validateReviewText } from "../../utils/reviewValidation";
import "./ReviewPopup.css";

const API_BASE =
  import.meta.env.VITE_API_BASE_URL ||
  "https://resume-builder-backend-66wy.onrender.com/api";

const reviewEndpoint = API_BASE.endsWith("/api")
  ? `${API_BASE}/reviews`
  : `${API_BASE}/api/reviews`;
const MAX_REVIEW_PHOTO_SIZE = 700 * 1024;

export default function ReviewPopup({ templateId, onClose, onSuccess }) {
  const modalRoot = document.getElementById("modal-root");
  const { isEmailVerified, refreshUser, setUser, user } = useAuth();
  const photoInputRef = useRef(null);

  const [rating, setRating] = useState(5);
  const [gender, setGender] = useState("");
  const [showPhoto, setShowPhoto] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState("");
  const [photoError, setPhotoError] = useState("");
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const trimmedComment = comment.trim();
  const remainingChars = Math.max(0, MIN_REVIEW_LENGTH - trimmedComment.length);
  const reviewValidation = validateReviewText(trimmedComment);
  const hasMinimumLength = trimmedComment.length >= MIN_REVIEW_LENGTH;
  const displayPhoto = selectedPhoto || user?.picture || "";

  if (!modalRoot) return null;

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (loading) return;

    const token = localStorage.getItem("token");
    if (!token) {
      setError("Please login again to submit your review.");
      return;
    }

    if (!isEmailVerified) {
      setError("Please verify your email before submitting a review.");
      return;
    }

    if (!reviewValidation.isValid) {
      setError(reviewValidation.message);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch(reviewEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          rating,
          comment: trimmedComment,
          templateId,
          gender,
          showPhoto: showPhoto && Boolean(displayPhoto),
          photoUrl: selectedPhoto,
        }),
      });

      const data = await res.json();

      if (!res.ok || data.success === false) {
        setError(data.message || "Review submission failed. Please try again.");
        return;
      }

      grantReviewAccess(user);
      localStorage.setItem("reviewSubmitted", "true");

      await refreshUser();

      setUser((prev) =>
        prev
          ? {
              ...prev,
              canAccessPremium: true,
            }
          : prev
      );

      if (typeof onSuccess === "function") {
        await onSuccess(data);
      }

      onClose();
    } catch (err) {
      console.error("Review submit error:", err);
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const openPhotoPicker = () => {
    photoInputRef.current?.click();
  };

  const handlePhotoToggle = (event) => {
    const checked = event.target.checked;
    setShowPhoto(checked);
    setPhotoError("");

    if (checked) {
      openPhotoPicker();
    }
  };

  const handlePhotoChange = (event) => {
    const file = event.target.files?.[0];
    setPhotoError("");

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setPhotoError("Please choose a JPG, PNG, or WebP image.");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_REVIEW_PHOTO_SIZE) {
      setPhotoError("Please choose an image under 700 KB.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setSelectedPhoto(reader.result);
        setShowPhoto(true);
      }
    };
    reader.onerror = () => {
      setPhotoError("Could not read this image. Please choose another one.");
    };
    reader.readAsDataURL(file);
  };

  return createPortal(
    <div className="review-gate-overlay">
      <div className="review-gate-modal">
        <button
          type="button"
          className="review-gate-close"
          onClick={onClose}
          aria-label="Close review popup"
        >
          &times;
        </button>
        <h2 className="review-gate-title">Unlock Resume Access</h2>
        <p className="review-gate-subtitle">
          Write a precise review of at least {MIN_REVIEW_LENGTH} characters. Helpful, detailed reviews may be displayed on the Home Page after approval.
        </p>

        <form className="review-gate-form" onSubmit={handleSubmit}>
          <label className="review-gate-label">Rating</label>
          <div className="review-gate-stars">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                className={star <= rating ? "active" : ""}
                onClick={() => setRating(star)}
                aria-label={`${star} star rating`}
              >
                ★
              </button>
            ))}
          </div>

          <label className="review-gate-label" htmlFor="review-gender">
            Avatar
          </label>
          <select
            id="review-gender"
            className="review-gate-select"
            value={gender}
            onChange={(event) => setGender(event.target.value)}
          >
            <option value="">Default avatar</option>
            <option value="male">Male avatar</option>
            <option value="female">Female avatar</option>
          </select>

          <div className="review-gate-photo-option">
            <label className="review-gate-photo">
              <input
                type="checkbox"
                checked={showPhoto}
                onChange={handlePhotoToggle}
              />
              <span>Show my real photo with my review</span>
            </label>
            <p className="review-gate-photo-help">
              {displayPhoto
                ? "Real photos make reviews look more genuine and help visitors trust the experience."
                : "Check this option to choose a photo. If no photo is selected, an avatar will be used."}
            </p>
            <input
              ref={photoInputRef}
              className="review-gate-photo-input"
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handlePhotoChange}
            />
            {showPhoto && (
              <div className="review-gate-photo-actions">
                {displayPhoto && (
                  <img className="review-gate-photo-preview" src={displayPhoto} alt="" />
                )}
                <button
                  type="button"
                  className="review-gate-photo-button"
                  onClick={openPhotoPicker}
                >
                  {displayPhoto ? "Change Photo" : "Choose Photo"}
                </button>
              </div>
            )}
            {photoError && <div className="review-gate-photo-error">{photoError}</div>}
          </div>

          <label className="review-gate-label" htmlFor="review-comment">
            Review
          </label>
          <textarea
            id="review-comment"
            className="review-gate-input"
            rows="4"
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            placeholder="What helped you most: templates, AI writing, PDF download, or ease of use?"
            required
          />
          <div className={reviewValidation.isValid ? "review-gate-help valid" : "review-gate-help"}>
            {hasMinimumLength
              ? reviewValidation.message
              : `${remainingChars} more characters needed for a meaningful review.`}
          </div>

          {error && <div className="review-gate-error">{error}</div>}

          <button
            type="submit"
            className="review-gate-submit"
            disabled={loading || !hasMinimumLength}
          >
            {loading ? "Submitting..." : "Submit Review"}
          </button>

          <button
            type="button"
            className="review-gate-cancel"
            onClick={onClose}
            disabled={loading}
          >
            Cancel
          </button>
        </form>
      </div>
    </div>,
    modalRoot
  );
}
