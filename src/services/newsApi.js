const BASE_URL = "https://newsapi.org/v2";

export async function fetchNews({ category = "general", query = "" } = {}) {
  const key = import.meta.env.VITE_NEWS_API_KEY;

  if (!key) {
    throw new Error("News API key is missing. Add VITE_NEWS_API_KEY to your .env file.");
  }

  const endpoint = query
    ? `${BASE_URL}/everything?q=${encodeURIComponent(query)}&language=en&sortBy=publishedAt&pageSize=30&apiKey=${key}`
    : `${BASE_URL}/top-headlines?country=us&category=${encodeURIComponent(category)}&pageSize=30&apiKey=${key}`;

  const response = await fetch(endpoint);
  const data = await response.json();

  if (!response.ok || data.status !== "ok") {
    throw new Error(data.message || "Unable to load the latest stories.");
  }

  return (data.articles || []).filter((article) => article.title && article.url);
}