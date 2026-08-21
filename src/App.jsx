import React, { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Sparkles, TrendingUp } from "lucide-react";
import TopBar from "./components/TopBar";
import CategoryNav from "./components/CategoryNav";
import ArticleCard from "./components/ArticleCard";
import SectionHeading from "./components/SectionHeading";
import Skeleton from "./components/Skeleton";
import ErrorState from "./components/ErrorState";
import Footer from "./components/Footer";
import { useNews } from "./hooks/useNews";
import { cleanText, formatDate } from "./utils/news";

export default function App() {
  const [category, setCategory] = useState("general");
  const [query, setQuery] = useState("");
  const [activeSearch, setActiveSearch] = useState("");
  const [theme, setTheme] = useState(() => localStorage.getItem("pulsenews-theme") || "light");

  const { articles, loading, error, load } = useNews(category);
  const featured = useMemo(() => articles[0], [articles]);
  const rest = useMemo(() => articles.slice(1), [articles]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("pulsenews-theme", theme);
  }, [theme]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")),
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [articles, loading]);

  const handleSearch = () => {
    const value = query.trim();
    setActiveSearch(value);
    if (value) load({ query: value });
    else load();
  };

  const handleCategory = (value) => {
    setCategory(value);
    setActiveSearch("");
    setQuery("");
  };

  const retry = () => activeSearch ? load({ query: activeSearch }) : load();

  return (
    <div className="app-shell" id="top">
      <div className="grain" />
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <TopBar
        query={query}
        setQuery={setQuery}
        onSearch={handleSearch}
        theme={theme}
        onThemeToggle={() => setTheme((current) => current === "light" ? "dark" : "light")}
      />
      <CategoryNav active={category} onChange={handleCategory} />

      <main className="container">
        <section className="hero-intro reveal">
          <div className="hero-copy">
            <div className="eyebrow"><span className="live-dot" /> NEWS INTELLIGENCE</div>
            <h1>Stay informed.<br /><em>Think clearly.</em></h1>
            <p>Curated headlines, meaningful context, and the stories shaping the world — without the noise.</p>
          </div>
          <div className="hero-side">
            <div className="hero-side-icon"><Sparkles size={18} /></div>
            <div><strong>Fresh perspective</strong><span>Updated from live sources</span></div>
          </div>
        </section>

        <div className="editorial-rule reveal"><span /> TODAY'S EDITION <span /></div>

        {activeSearch && (
          <div className="search-result-note reveal">
            <span>Showing results for <strong>“{activeSearch}”</strong></span>
            <button onClick={() => { setQuery(""); setActiveSearch(""); load(); }}>Clear search</button>
          </div>
        )}

        {loading && <Skeleton />}
        {error && !loading && <ErrorState message={error} onRetry={retry} />}

        {!loading && !error && featured && (
          <>
            <section className="featured-section">
              <SectionHeading eyebrow="LEAD STORY" title="What matters now" note={`${articles.length} stories available`} />
              <ArticleCard article={featured} featured index={0} />
              <div className="featured-summary reveal">
                <TrendingUp size={15} />
                <span><strong>{featured.source?.name || "Top source"}</strong> · {formatDate(featured.publishedAt)} · {cleanText(featured.description, "Open the lead story for the latest details.")}</span>
              </div>
            </section>

            <section className="latest-section" id="latest">
              <SectionHeading eyebrow="THE LATEST" title="More to explore" note="Open any story for the full article" />
              <div className="news-grid">
                {rest.map((article, index) => <ArticleCard key={`${article.url}-${index}`} article={article} index={index + 1} />)}
              </div>
            </section>

            <div className="closing-note reveal">
              <span>Read beyond the headline.</span>
              <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Back to top <ArrowUpRight size={14} /></a>
            </div>
          </>
        )}

        {!loading && !error && !featured && (
          <section className="empty-state reveal"><span className="section-eyebrow">NO RESULTS</span><h2>No stories found.</h2><p>Try another search or category.</p></section>
        )}

        <Footer />
      </main>
    </div>
  );
}
