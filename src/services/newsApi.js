const BASE_URL = "https://api.currentsapi.services/v1";

export async function fetchNews({
  category = "general",
  query = "",
} = {}) {
  const key = import.meta.env.VITE_CURRENTS_API_KEY;

  if (!key) {
    throw new Error(
      "Currents API key is missing. Add VITE_CURRENTS_API_KEY to your .env file."
    );
  }

  let endpoint;

  if (query.trim()) {
    endpoint = `${BASE_URL}/search?keywords=${encodeURIComponent(
      query.trim()
    )}&language=en`;
  } else {
    endpoint = `${BASE_URL}/latest-news?language=en`;
  }

const response = await fetch(endpoint, {
  headers: {
    Authorization: `Bearer ${key}`,
  },
});

  const data = await response.json();

  if (!response.ok || data.status !== "ok") {
    throw new Error(
      data.message || "Unable to load the latest stories."
    );
  }

  return (data.news || [])
    .filter((article) => article.title && article.url)
    .map((article) => ({
      title: article.title,
      description: article.description || "",
      url: article.url,
      image: article.image || "",
      publishedAt: article.published || "",
      source: {
        name: article.author || "Currents",
      },
      author: article.author || "",
    }));
}