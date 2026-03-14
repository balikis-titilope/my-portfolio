const { GoogleGenerativeAI } = require("@google/generative-ai");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config({ path: path.join(__dirname, ".env") });

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function writeArticle(research) {
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });

  const prompt = `
    You are a "Content Writer Agent" for a prestigious AI & Data portfolio.
    Using the provided technical research, write a structured, engaging article.
    
    Research Data:
    ${JSON.stringify(research, null, 2)}
    
    Article Requirements:
    - Title: Catchy and SEO optimized.
    - Hook: A strong opening sentence.
    - Introduction: Set the stage.
    - Beginner Explanation: Explain the core concept simply.
    - Technical Insight: Dive into the nuances from the research.
    - Real-world example: Incorporate the researched examples.
    - Key Takeaways: Bulleted list of 3-5 items.
    
    LinkedIn Post Requirements:
    - Length: 150-300 words.
    - Hook: Must stop the scroll.
    - Insight: One core high-value tip.
    - CTA: Reference the full article.
    
    Format the output as a JSON object with "fullArticle" (Markdown) and "linkedinPost" (Text) keys.
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text();
    text = text.replace(/```json/g, "").replace(/```/g, "").trim();
    
    const content = JSON.parse(text);
    console.log("--- WRITER AGENT OUTPUT ---");
    console.log("Article Title:", content.fullArticle.split('\n')[0]);
    return content;
  } catch (error) {
    console.error("Error in Writer Agent:", error);
  }
}

module.exports = writeArticle;
