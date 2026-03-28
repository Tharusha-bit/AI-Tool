import { useState } from "react";
import "./App.css";

function App() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState("");
  const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:3001";

  const handleAudit = async (e) => {
    e.preventDefault();
    if (!url) return;

    setLoading(true);
    setError("");
    setResults(null);

    try {
      const response = await fetch(`${apiUrl}/api/audit`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url }),
      });

      if (!response.ok) {
        throw new Error(
          "Failed to fetch audit results. Ensure the backend is running.",
        );
      }

      const data = await response.json();
      setResults(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <header className="header">
        <h1>AI-Powered Website Audit Tool</h1>
        <p>Extract factual metrics and generate AI-driven UX/SEO insights.</p>
      </header>

      <form onSubmit={handleAudit} className="search-form">
        <input
          type="url"
          placeholder="Enter website URL (e.g., https://example.com)"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          required
          className="url-input"
        />
        <button type="submit" disabled={loading} className="submit-btn">
          {loading ? "Analyzing..." : "Run Audit"}
        </button>
      </form>

      {error && <div className="error-message">{error}</div>}

      {results && (
        <div className="results-grid">
          {/* LEFT COLUMN: Strictly Factual Metrics */}
          <section className="card metrics-card">
            <h2>Factual Metrics</h2>
            <div className="metrics-list">
              <div className="metric-item">
                <span>Total Word Count:</span>
                <strong>{results.metrics.wordCount}</strong>
              </div>
              <div className="metric-item">
                <span>Number of CTAs:</span>
                <strong>{results.metrics.ctaCount}</strong>
              </div>
              <div className="metric-item">
                <span>Total Images:</span>
                <strong>{results.metrics.images.total}</strong>
              </div>
              <div className="metric-item">
                <span>Images Missing Alt Text:</span>
                <strong>{results.metrics.images.missingAltPercentage}</strong>
              </div>
              <div className="metric-item">
                <span>Internal Links:</span>
                <strong>{results.metrics.links.internal}</strong>
              </div>
              <div className="metric-item">
                <span>External Links:</span>
                <strong>{results.metrics.links.external}</strong>
              </div>
            </div>

            <h3 className="sub-heading">Heading Tags</h3>
            <div className="metrics-list">
              <div className="metric-item">
                <span>H1 Count:</span>{" "}
                <strong>{results.metrics.headingCounts.H1}</strong>
              </div>
              <div className="metric-item">
                <span>H2 Count:</span>{" "}
                <strong>{results.metrics.headingCounts.H2}</strong>
              </div>
              <div className="metric-item">
                <span>H3 Count:</span>{" "}
                <strong>{results.metrics.headingCounts.H3}</strong>
              </div>
            </div>

            <h3 className="sub-heading">Meta Data</h3>
            <div className="meta-data">
              <p>
                <strong>Title:</strong> {results.metrics.meta.title || "N/A"}
              </p>
              <p>
                <strong>Description:</strong>{" "}
                {results.metrics.meta.description || "N/A"}
              </p>
            </div>
          </section>

          {/* RIGHT COLUMN: AI Insights & Recommendations */}
          <section className="card ai-card">
            <h2>AI Analysis & Insights</h2>

            <div className="insights-section">
              <h3 className="sub-heading">Structured Insights</h3>
              <ul className="insight-list">
                {results.insights.map((insight, index) => (
                  <li key={index}>
                    <strong>{insight.category}:</strong> {insight.observation}
                  </li>
                ))}
              </ul>
            </div>

            <div className="recommendations-section">
              <h3 className="sub-heading">Actionable Recommendations</h3>
              <ul className="recommendation-list">
                {results.recommendations.map((rec, index) => (
                  <li key={index}>{rec}</li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

export default App;
