import { useCallback, useEffect, useState } from "react";
import { fetchNews } from "../services/newsApi";

export function useNews(category) {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async (options = {}) => {
    setLoading(true);
    setError("");

    try {
      const data = await fetchNews({ category, ...options });
      setArticles(data);
    } catch (err) {
      setArticles([]);
      setError(err?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }, [category]);

  useEffect(() => {
    load();
  }, [load]);

  return { articles, loading, error, load };
}