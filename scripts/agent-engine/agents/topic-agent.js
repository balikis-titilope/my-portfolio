const { GoogleGenerativeAI } = require("@google/generative-ai");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config({ path: path.join(__dirname, ".env") });

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function discoverTopics() {
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const prompt = `
    You are a "Topic Discovery Agent" for a high-end AI & Data Science portfolio.
    Your goal is to find 3 interesting, high-impact technical blog post topics for this week.
    
    Inputs / Expertise:
    - AI & LLM Orchestration
    - Data Science & Predictive Analytics
    - Machine Learning Production (MLOps)
    - Frontend Data Visualization (React, Recharts, Framer Motion)
    - Product Analytics
    
    For each topic, provide:
    1. A compelling Title
    2. A short justification of why it's relevant right now (LinkedIn popularity, educational value)
    3. A brief outline of 3 key sub-points.
    
    Format the output as a JSON array of objects.
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text();
    
    // Simple cleaning of markdown code blocks if present
    text = text.replace(/```json/g, "").replace(/```/g, "").trim();
    
    const topics = JSON.parse(text);
    console.log("--- TOPIC DISCOVERY AGENT OUTPUT ---");
    console.log(JSON.stringify(topics, null, 2));
    return topics;
  } catch (error) {
    console.error("Error in Topic Discovery Agent:", error);
  }
}

if (require.main === module) {
  discoverTopics();
}

module.exports = discoverTopics;
