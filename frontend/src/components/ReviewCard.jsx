import React from "react";
import "./ReviewCard.css";

function ReviewAvatar({ gender, name, photoUrl }) {
  if (photoUrl) {
    return (
      <img
        className="review-card-avatar image"
        src={photoUrl}
        alt=""
        loading="lazy"
      />
    );
  }

  const avatarClass = gender
    ? `review-card-avatar ${gender}`
    : "review-card-avatar neutral";

  return (
    <span className={avatarClass} aria-label={`${name} avatar`} role="img">
      <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
        <circle className="review-avatar-bg" cx="24" cy="24" r="24" />
        {gender === "female" && (
          <path
            className="review-avatar-hair"
            d="M14 24c0-8 4.8-14 10.4-14S35 16 35 24c0 6.8-3.1 12-5.8 14H18.8C16.3 36 14 30.8 14 24Z"
          />
        )}
        <circle className="review-avatar-head" cx="24" cy="20" r="7" />
        <path
          className="review-avatar-body"
          d="M11 41c1.9-7.4 6.7-11.1 13-11.1S35.1 33.6 37 41"
        />
        {gender === "male" && (
          <path className="review-avatar-detail" d="M17 17c2.2-5.1 11.8-5.1 14 0" />
        )}
      </svg>
    </span>
  );
}

export default function ReviewCard({ review }) {
  const rating = Math.max(0, Math.min(5, Number(review.rating) || 0));
  const name = review.name || review.user?.name || "Anonymous";
  const gender = ["male", "female"].includes(review.gender) ? review.gender : "";
  const photoUrl = review.showPhoto ? review.photoUrl : "";

  return (
    <div className="review-card">
      <div className="review-header">
        <div className="review-person">
          <ReviewAvatar gender={gender} name={name} photoUrl={photoUrl} />
          <strong className="review-name">{name}</strong>
        </div>

        <div className="review-stars">
          {"★".repeat(rating)}
          {"☆".repeat(5 - rating)}
        </div>
      </div>

      <p className="review-comment">
        {review.comment || review.review || ""}
      </p>
    </div>
  );
}
