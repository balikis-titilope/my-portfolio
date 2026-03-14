const discoverTopics = require("./agents/topic-agent");
const researchTopic = require("./agents/research-agent");
const writeArticle = require("./agents/writer-agent");
const editContent = require("./agents/editor-agent");
const publishContent = require("./agents/publisher-agent");

async function runWeeklyAutomation() {
  console.log("🚀 Starting Weekly Content Automation Engine...");
  
  try {
    // 1. Topic Discovery
    const topics = await discoverTopics();
    if (!topics || topics.length === 0) throw new Error("No topics discovered.");
    
    // Pick the top topic for this run
    const selectedTopic = topics[0];
    console.log(`📍 Selected Topic: ${selectedTopic.title}`);
    
    // 2. Research
    console.log("🔍 Researching topic...");
    const research = await researchTopic(selectedTopic);
    
    // 3. Writing
    console.log("✍️ Drafting article and LinkedIn post...");
    const draft = await writeArticle(research);
    
    // 4. Editing
    console.log("✂️ Refining content for quality...");
    const refined = await editContent(draft);
    
    // 5. Publishing
    console.log("📦 Publishing to Portfolio & LinkedIn buffer...");
    const published = await publishContent(refined, selectedTopic);
    
    console.log("✅ Weekly Content Automation Complete!");
    console.log(`Article: ${published.title} is now LIVE on your portfolio.`);
    
  } catch (error) {
    console.error("❌ Automation Engine Failed:", error);
  }
}

// Run the engine
runWeeklyAutomation();
