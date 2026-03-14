const { GoogleGenerativeAI } = require("@google/generative-ai");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config({ path: path.join(__dirname, ".env") });

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function researchTopic(topic) {
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });

  const prompt = `
    You are a "Research Agent" for a technical content engine.
    Topic: ${topic.title}
    Justification: ${topic.justification}
    Sub-points: ${topic.subPoints.join(", ")}
    
    Your task is to gather deep technical research on this topic.
    Provide:
    1. Key Concepts: 3-5 fundamental technical principles.
    2. Real-world Examples: 2 concrete scenarios or industry use cases.
    3. Statistics or Trends: Any data-driven insights related to the topic.
    4. Common Misconceptions: 2 things people usually get wrong.
    5. Advanced Insights: A section for experienced practitioners.
    
    Format the output as a detailed JSON object.
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text();
    text = text.replace(/```json/g, "").replace(/```/g, "").trim();
    
    const research = JSON.parse(text);
    console.log("--- RESEARCH AGENT OUTPUT ---");
    console.log(JSON.stringify(research, null, 2));
    return research;
  } catch (error) {
    console.error("Error in Research Agent:", error);
  }
}

module.exports = researchTopic;
