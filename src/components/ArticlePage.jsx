import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, User, Calendar, Clock, Share2 } from 'lucide-react'

export function ArticlePage({ article, onBack }) {
  // Scroll to top when article is loaded
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <motion.article 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-3xl mx-auto space-y-12 pb-24"
    >
      <button 
        onClick={onBack}
        className="group flex items-center space-x-2 text-muted hover:text-primary transition-colors mt-8"
      >
        <ArrowLeft size={18} className="transition-transform group-hover:-translate-x-1" />
        <span className="font-medium">Back to Home</span>
      </button>

      <header className="space-y-6">
        <div className="flex items-center space-x-3">
          <span className="text-xs font-bold uppercase tracking-widest text-primary bg-primary/10 px-3 py-1 rounded-full">
            {article.category}
          </span>
          <span className="text-xs font-medium text-muted flex items-center">
            <Calendar size={12} className="mr-1" />
            {article.date}
          </span>
          <span className="text-xs font-medium text-muted flex items-center">
            <Clock size={12} className="mr-1" />
            {article.readTime} read
          </span>
        </div>
        
        <h1 className="text-4xl md:text-5xl font-heading font-bold leading-tight">
          {article.title}
        </h1>
        
        <div className="flex items-center justify-between border-y border-border py-4">
          <div className="flex items-center space-x-3">
             <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm ring-2 ring-background">
               B
             </div>
             <div>
               <p className="text-sm font-semibold">Balikis Titilope</p>
               <p className="text-xs text-muted">AI & Data Specialist</p>
             </div>
          </div>
          <button className="p-2 hover:bg-primary/10 hover:text-primary rounded-lg transition-colors text-muted">
             <Share2 size={18} />
          </button>
        </div>
      </header>

      <div className="prose prose-slate dark:prose-invert max-w-none prose-headings:font-heading prose-a:text-primary hover:prose-a:text-primary/80 space-y-6 font-body text-foreground/90 leading-relaxed">
        <p className="text-lg text-muted">
          Welcome to this in-depth exploration of <strong>{article.title}</strong>. 
          As a data-driven developer, I believe that understanding the "why" and "how" behind the tools we use is just as important as the code itself.
        </p>

        <h2 className="text-2xl font-bold font-heading mt-10 mb-4">The Current Landscape</h2>
        <p>
          In today's fast-paced tech environment, the intersection of data analytics and software development has never been more crucial. 
          We are moving away from siloed teams toward integrated solutions where data directly informs user experiences and business logic.
          This shift requires a new breed of professionals who can not only build scalable applications but also extract meaningful insights from the data they generate.
        </p>

        <div className="my-8 p-6 bg-secondary/5 border-l-4 border-secondary rounded-r-xl">
          <p className="italic text-lg text-secondary m-0">
            "The goal is to turn data into information, and information into insight." 
            <span className="block text-sm mt-2 font-bold">— Carly Fiorina</span>
          </p>
        </div>

        <h2 className="text-2xl font-bold font-heading mt-10 mb-4">Technical Approach</h2>
        <p>
          When tackling complex data problems within a full-stack context, my methodology usually involves:
        </p>
        <ul className="list-disc pl-6 space-y-2 mb-6">
          <li><strong>Data Collection & Cleaning:</strong> Ensuring the foundational data is accurate and reliable using tools like Pandas and SQL.</li>
          <li><strong>Analysis & Modeling:</strong> Applying statistical methods or machine learning models (e.g., scikit-learn) to identify patterns.</li>
          <li><strong>Actionable Visualization:</strong> Presenting the findings through interactive dashboards (using React, Recharts, or Chart.js) that allow stakeholders to explore the data dynamically.</li>
        </ul>

        <h2 className="text-2xl font-bold font-heading mt-10 mb-4">Conclusion & Next Steps</h2>
        <p>
          Bridging the gap between raw data and actionable engineering is an ongoing journey. Stay tuned for more deep dives into specific implementations, case studies, and code breakdowns.
        </p>
      </div>

    </motion.article>
  )
}
