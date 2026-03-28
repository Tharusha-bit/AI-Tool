// scraper.js
const axios = require("axios");
const cheerio = require("cheerio");

async function scrapeWebsite(url) {
  try {
    const { data } = await axios.get(url, {
      headers: { "User-Agent": "Mozilla/5.0" },
    });
    const $ = cheerio.load(data);

    // Factual Metrics Extraction
    const textContent = $("body").text().replace(/\s+/g, " ").trim();
    const wordCount = textContent.split(" ").length; // Total word count [cite: 18]

    const headingCounts = {
      H1: $("h1").length,
      H2: $("h2").length,
      H3: $("h3").length, // Heading counts (H1-H3) [cite: 19]
    };

    // Number of CTAs (buttons or primary action links) [cite: 20]
    const ctaCount = $('button, a.btn, a.button, input[type="submit"]').length;

    let internalLinks = 0;
    let externalLinks = 0;
    const baseUrl = new URL(url).hostname;

    $("a").each((_, el) => {
      const href = $(el).attr("href");
      if (href) {
        if (href.startsWith("/") || href.includes(baseUrl)) {
          internalLinks++;
        } else if (href.startsWith("http")) {
          externalLinks++;
        }
      }
    }); // Number of internal vs external links [cite: 20]

    const totalImages = $("img").length; // Number of images [cite: 21]
    const imagesWithoutAlt = $('img:not([alt]), img[alt=""]').length;
    const missingAltPercentage =
      totalImages > 0 ? ((imagesWithoutAlt / totalImages) * 100).toFixed(2) : 0; // % of images missing alt text [cite: 22]

    const metaTitle =
      $("title").text() || $('meta[property="og:title"]').attr("content"); // Meta title [cite: 23]
    const metaDescription =
      $('meta[name="description"]').attr("content") ||
      $('meta[property="og:description"]').attr("content"); // Meta description [cite: 23]

    return {
      url,
      metrics: {
        wordCount,
        headingCounts,
        ctaCount,
        links: { internal: internalLinks, external: externalLinks },
        images: {
          total: totalImages,
          missingAltPercentage: `${missingAltPercentage}%`,
        },
        meta: { title: metaTitle, description: metaDescription },
      },
      rawTextSnippet: textContent.substring(0, 3000), // Pass a snippet to AI for context
    };
  } catch (error) {
    throw new Error(`Scraping failed: ${error.message}`);
  }
}

module.exports = { scrapeWebsite };
