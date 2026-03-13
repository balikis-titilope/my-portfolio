import React from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const blogPosts = [
  {
    title: 'Data Storytelling: Why the "So What" Matters',
    category: 'Analysis',
    date: 'March 10, 2024',
    readTime: '5 min',
    url: '#'
  },
  {
    title: 'Frontend Meets Data Science: Building with Recharts',
    category: 'Development',
    date: 'Feb 28, 2024',
    readTime: '8 min',
    url: '#'
  },
  {
    title: 'Deploying Predictive Models to Production',
    category: 'AI/ML',
    date: 'Feb 12, 2024',
    readTime: '12 min',
    url: '#'
  }
]

export function Insights({ onReadArticle }) {
  return (
    <section id="insights" className="space-y-12 py-12">
      <div className="space-y-4">
        <h2 className="text-3xl font-heading font-bold">Insights & Publications</h2>
        <div className="h-1 w-20 bg-primary rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.map((post, i) => (
          <motion.div
            key={i}
            onClick={() => onReadArticle && onReadArticle(post)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="dashboard-card group flex flex-col justify-between cursor-pointer"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-widest text-primary bg-primary/10 px-2 py-0.5 rounded">
                  {post.category}
                </span>
                <span className="text-[10px] font-medium text-muted">{post.date}</span>
              </div>
              <h3 className="text-xl font-bold font-heading group-hover:text-primary transition-colors">
                {post.title}
              </h3>
            </div>
            
            <div className="mt-8 flex items-center justify-between border-t border-border pt-4">
               <span className="text-xs text-muted font-medium">{post.readTime} read</span>
               <div className="p-2 bg-background rounded-lg group-hover:bg-primary/10 group-hover:text-primary transition-all">
                 <ArrowUpRight size={16} />
               </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
