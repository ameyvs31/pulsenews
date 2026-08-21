export function cleanText(value, fallback = "Read the full story for more details.") {
  return value && value !== "[Removed]" ? value : fallback;
}

export function formatDate(value) {
  if (!value) return "Recently";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Recently";

  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export function readingTime(title = "", description = "") {
  const words = `${title} ${description}`.trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 190))} min read`;
}