// aiService.js
const { OpenAI } = require("openai");
const fs = require("fs");
const path = require("path");
require("dotenv").config();

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

async function generateInsights(scrapedData) {
  const systemPrompt = `You are an expert web usability and SEO auditor. Analyze the provided factual metrics and website text snippet. 
    You must return a raw JSON object with two keys: "insights" and "recommendations".
    - "insights" must be an array of objects ({ category, observation }) covering SEO structure, messaging clarity, CTA usage, content depth, and obvious UX concerns. They must be grounded in the extracted metrics and clearly reference the factual data.
    - "recommendations" must be an array of 3-5 prioritized, actionable string statements tied directly to the metrics.`; // System prompt used [cite: 49]

  const userPrompt = `Analyze the following website data:\n\nMetrics:\n${JSON.stringify(scrapedData.metrics, null, 2)}\n\nContent Snippet:\n${scrapedData.rawTextSnippet}`; // User prompt constructed [cite: 50]

  // Log the structured inputs sent to the model [cite: 51]
  const logData = {
    timestamp: new Date().toISOString(),
    systemPrompt,
    userPrompt,
  };

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      response_format: { type: "json_object" }, // Enforce structured output [cite: 59]
    });

    const rawOutput = response.choices[0].message.content; // Raw model outputs [cite: 52]
    logData.rawOutput = rawOutput;

    // Save prompt logs to disk to satisfy the deliverable requirement [cite: 47, 53]
    fs.writeFileSync(
      path.join(__dirname, `prompt_log_${Date.now()}.json`),
      JSON.stringify(logData, null, 2),
    );

    return JSON.parse(rawOutput);
  } catch (error) {
    console.error("AI Generation Error", error);
    throw new Error("Failed to generate AI insights");
  }
}

module.exports = { generateInsights };
