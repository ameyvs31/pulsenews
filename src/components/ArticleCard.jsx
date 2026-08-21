import React, { useState } from "react";
import {
  ArrowUpRight,
  Clock3,
  ImageOff,
} from "lucide-react";

import {
  cleanText,
  formatDate,
  readingTime,
} from "../utils/news";

function Fallback({ source }) {
  const initials = (source || "PN")
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="image-fallback">
      <span className="fallback-orb" />
      <small>PulseNews</small>
      <strong>{initials}</strong>
      <ImageOff size={15} />
    </div>
  );
}

export default function ArticleCard({
  article,
  featured = false,
  index = 0,
}) {
  const [imageFailed, setImageFailed] = useState(false);

  // Currents API uses `image`
  const image = article?.image;

  const cardClass = featured
    ? "article-card featured-card reveal is-visible"
    : "article-card reveal";

  return (
    <article
      className={cardClass}
      style={{
        "--delay": `${Math.min(index, 8) * 55}ms`,
      }}
    >
      <a
        href={article.url}
        target="_blank"
        rel="noreferrer"
        className="article-link"
      >
        <div className="article-image">
          {image && !imageFailed ? (
            <img
              src={image}
              alt=""
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <Fallback source={article.source?.name} />
          )}

          <div className="image-shade" />

          <span className="source-badge">
            {article.source?.name || "News"}
          </span>

          <span className="image-arrow">
            <ArrowUpRight size={18} />
          </span>
        </div>

        <div className="article-body">
          <div className="article-meta">
            <span>
              {formatDate(article.publishedAt)}
            </span>

            <span className="meta-dot">
              •
            </span>

            <span className="read-time">
              <Clock3 size={12} />
              {readingTime(
                article.title,
                article.description
              )}
            </span>
          </div>

          <h3>{article.title}</h3>

          <p>
            {cleanText(article.description)}
          </p>

          <span className="read-link">
            Read story
            <ArrowUpRight size={14} />
          </span>
        </div>
      </a>
    </article>
  );
}