// server.js
const express = require("express");
const cors = require("cors");
const { scrapeWebsite } = require("./scraper");
const { generateInsights } = require("./aiService");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/audit", async (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: "URL is required" });

  try {
    // 1. Scrape the factual metrics
    const scrapedData = await scrapeWebsite(url);

    // 2. Generate AI insights grounded in the structured data
    const aiAnalysis = await generateInsights(scrapedData);

    // 3. Return separated factual metrics and AI insights
    res.json({
      metrics: scrapedData.metrics,
      insights: aiAnalysis.insights,
      recommendations: aiAnalysis.recommendations,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
