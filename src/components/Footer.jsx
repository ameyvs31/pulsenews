import React from "react";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <strong>PulseNews</strong>
        <span>A focused interface for the world's headlines.</span>
      </div>
      <a href="#top">Back to top <ArrowUpRight size={14} /></a>
    </footer>
  );
}