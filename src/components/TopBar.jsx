import React from "react";
import { ArrowUpRight, Moon, Search, Sun } from "lucide-react";

export default function TopBar({ query, setQuery, onSearch, theme, onThemeToggle }) {
  const submit = (e) => { e.preventDefault(); onSearch(); };
  return (
    <header className="topbar">
      <a className="brand" href="#top" aria-label="PulseNews home">
        <span className="brand-mark"><span>P</span></span>
        <span className="brand-copy"><strong>PulseNews</strong><small>EDITORIAL INTELLIGENCE</small></span>
      </a>

      <form className="search-box" onSubmit={submit}>
        <Search size={18} />
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search the news..." aria-label="Search the news" />
        <button type="submit">Search</button>
      </form>

      <div className="top-actions">
        <button className="theme-toggle" type="button" onClick={onThemeToggle} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`} title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}>
          {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
          <span>{theme === "light" ? "Dark" : "Light"}</span>
        </button>
        <a className="top-link" href="https://github.com/ameyvs31" target="_blank" rel="noreferrer" aria-label="Open GitHub"><span>GitHub</span><ArrowUpRight size={15} /></a>
      </div>
    </header>
  );
}
