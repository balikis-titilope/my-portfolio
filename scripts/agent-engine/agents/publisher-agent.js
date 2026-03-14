const fs = require("fs");
const path = require("path");

async function publishContent(refinedContent, topic) {
  const blogsPath = path.join(__dirname, "../../src/data/blog-posts.json");
  const linkedinPath = path.join(__dirname, "../output/linkedin-pending.txt");
  
  // Ensure output directory exists
  if (!fs.existsSync(path.join(__dirname, "../output"))) {
    fs.mkdirSync(path.join(__dirname, "../output"));
  }

  // 1. Update Blog Posts JSON
  const blogData = JSON.parse(fs.readFileSync(blogsPath, "utf8"));
  
  const newPost = {
    id: topic.title.toLowerCase().replace(/ /g, "-").replace(/[^\w-]/g, ""),
    title: topic.title,
    category: topic.category || "AI/ML",
    date: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
    readTime: "6 min", // Estimated
    url: "#",
    excerpt: refinedContent.fullArticle.split('\n').find(l => l.length > 50) || "New technical insight published."
  };

  blogData.unshift(newPost); // Add to beginning
  fs.writeFileSync(blogsPath, JSON.stringify(blogData, null, 2));

  // 2. Save LinkedIn Post
  const linkedinOut = `--- ${newPost.title} ---\n\n${refinedContent.linkedinPost}\n\n[Full Article Link: ${newPost.url}]`;
  fs.writeFileSync(linkedinPath, linkedinOut);

  // 3. Save full article as markdown file (Optional but good for portfolio)
  const articleDir = path.join(__dirname, "../../public/insights");
  if (!fs.existsSync(articleDir)) {
    fs.mkdirSync(articleDir, { recursive: true });
  }
  fs.writeFileSync(path.join(articleDir, `${newPost.id}.md`), refinedContent.fullArticle);

  console.log("--- PUBLISHER AGENT OUTPUT ---");
  console.log(`Blog post added to ${blogsPath}`);
  console.log(`LinkedIn post saved to ${linkedinPath}`);
  
  return newPost;
}

module.exports = publishContent;
