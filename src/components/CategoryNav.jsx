import React from "react";

const categories = [["general", "For You"], ["business", "Business"], ["technology", "Technology"], ["science", "Science"], ["health", "Health"], ["sports", "Sports"], ["entertainment", "Culture"]];

export default function CategoryNav({ active, onChange }) {
  return <nav className="category-nav" aria-label="News categories"><div className="category-inner">
    {categories.map(([value, label]) => <button key={value} className={active === value ? "category active" : "category"} onClick={() => onChange(value)}>{label}</button>)}
    <span className="nav-spacer" /><span className="live-indicator"><i /> LIVE SOURCES</span>
  </div></nav>;
}
