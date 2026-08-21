import React from "react";

export default function Skeleton() {
  return (
    <section className="loading-section" aria-label="Loading news">
      <div className="skeleton-feature">
        <div className="skeleton skeleton-image" />
        <div className="skeleton-lines">
          <div className="skeleton skeleton-line small" />
          <div className="skeleton skeleton-line large" />
          <div className="skeleton skeleton-line medium" />
          <div className="skeleton skeleton-line tiny" />
        </div>
      </div>
      <div className="skeleton-grid">
        {Array.from({ length: 6 }).map((_, i) => (
          <div className="skeleton-card" key={i}>
            <div className="skeleton skeleton-thumb" />
            <div className="skeleton skeleton-line medium" />
            <div className="skeleton skeleton-line large" />
            <div className="skeleton skeleton-line tiny" />
          </div>
        ))}
      </div>
    </section>
  );
}