import React from "react";
import { RefreshCw, TriangleAlert } from "lucide-react";

export default function ErrorState({ message, onRetry }) {
  return (
    <section className="error-state">
      <div className="error-icon"><TriangleAlert size={20} /></div>
      <div>
        <strong>We couldn't load the newsroom.</strong>
        <p>{message}</p>
      </div>
      <button onClick={onRetry}><RefreshCw size={15} /> Retry</button>
    </section>
  );
}