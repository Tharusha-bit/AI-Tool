# AI-Native Website Audit Tool

An intelligent, lightweight website auditing tool built to extract factual page metrics and generate structured, actionable UX and SEO insights using AI. 

This project was developed to demonstrate AI-native engineering principles, specifically focusing on the clean separation of deterministic data scraping and probabilistic AI analysis.

---

## 🏗️ Architecture Overview

The application utilizes a decoupled, modern web stack to separate concerns effectively:

* **Backend (Node.js / Express):** Acts as the orchestration layer. It utilizes `cheerio` to fetch and parse static HTML for deterministic metric extraction (word count, link ratios, heading tags). It then passes this structured data to the OpenAI API.
* **AI Orchestration (OpenAI gpt-4o-mini):** Acts purely as an analytical engine. It is strictly prompted to return a standardized JSON object containing specific insights and prioritized recommendations based *only* on the provided metrics.
* **Frontend (React / Vite):** A responsive interface that distinctly separates the presentation of factual data from AI-generated insights, ensuring clarity for the end-user.

---

## 🧠 AI Design Decisions

1. **Separation of Scraping and AI:** The LLM is intentionally not used for web browsing or DOM scraping. Relying on deterministic code (Cheerio) for factual metrics is faster, cheaper, and 100% accurate compared to asking an LLM to count elements. The AI is reserved strictly for high-level reasoning.
2. **Structured Outputs (JSON Mode):** The system prompt forces the LLM to return a strict JSON structure (`{ insights: [], recommendations: [] }`). This guarantees the frontend receives predictable, map-able data arrays rather than an unpredictable wall of markdown text.
3. **Data Grounding:** The prompt explicitly instructs the LLM to tie its recommendations directly to the extracted metrics, preventing generic "hallucinated" advice and ensuring practical relevance to a web agency.

---

## ⚖️ Trade-offs Made

* **Static Scraping vs. Headless Browsing:** Due to the scope constraints, I utilized `cheerio` for static HTML parsing. 
    * *Pros:* It is incredibly fast and lightweight.
    * *Cons:* It cannot execute JavaScript. Therefore, fully Client-Side Rendered (CSR) Single Page Applications (SPAs) will not return accurate metrics compared to using a heavier headless browser.
* **Single URL Execution:** The tool currently processes the request synchronously. For a production tool analyzing heavier pages or performing deep crawls, an asynchronous queue (like Redis/Bull) would be necessary to prevent timeouts.

---

## 🚀 What I Would Improve With More Time

1. **Implement Puppeteer/Playwright:** Swap `cheerio` for a headless browser to accurately analyze dynamic, JavaScript-heavy modern web apps.
2. **Google PageSpeed API Integration:** Incorporate real Core Web Vitals (LCP, FID, CLS) alongside the standard DOM metrics for a truly comprehensive SEO/UX audit.
3. **Enhanced Prompt Chaining:** Break the single AI call into specialized agents (e.g., one specifically for SEO structure, one for UX/Messaging) to increase the depth and specificity of the insights.
4. **Caching Layer:** Implement a database or Redis cache to store past audit results, preventing redundant LLM API calls and scraping requests for recently audited URLs.

---

## 📂 Deliverables & Setup

### Prompt Logs
[cite_start]As requested, reasoning traces and raw prompt logs (showing system prompts, structured inputs, and raw JSON outputs) are saved and included in the `/prompt-logs` directory[cite: 72].

### Local Development Setup
If you wish to run this tool locally instead of using the deployed links:

**1. Clone the repository**
\`\`\`bash
git clone https://github.com/YourUsername/AI-Tool.git
cd AI-Tool
\`\`\`

**2. Setup Backend**
\`\`\`bash
# Install dependencies
npm install

# Create a .env file and add your OpenAI Key
echo "OPENAI_API_KEY=your_api_key_here" > .env
echo "PORT=3001" >> .env

# Start the server
node server.js
\`\`\`

**3. Setup Frontend**
Open a new terminal window:
\`\`\`bash
cd frontend
npm install
npm run dev
\`\`\`
Visit the localhost link provided by Vite to use the tool.
