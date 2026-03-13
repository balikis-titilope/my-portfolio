import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Database, 
  Layout, 
  BrainCircuit,
  Info,
  ChevronRight
} from 'lucide-react'
import { cn } from '../utils/cn'

const skillData = {
  analytics: [
    { name: 'Python', level: 'Primary', context: 'Data cleaning, EDA, Machine learning models' },
    { name: 'SQL', level: 'Advanced', context: 'Complex queries, Database design, ETL processes' },
    { name: 'Pandas', level: 'Core', context: 'Data manipulation, Time series analysis, Dataframes' },
    { name: 'Power BI', level: 'Strong', context: 'Interactive dashboards, Business intelligence, DAX' },
  ],
  fullstack: [
    { name: 'React', level: 'Primary', context: 'Single Page Apps, Hooks / Context API, Component Architecture' },
    { name: 'Node.js', level: 'Core', context: 'RESTful APIs, Express, JWT Authentication' },
    { name: 'Tailwind CSS', level: 'Advanced', context: 'Responsive design, Design systems, Animations' },
    { name: 'API Design', level: 'Strong', context: 'Clean integrations, Performance optimization, Webhooks' },
  ],
  ai: [
    { name: 'Scikit-Learn', level: 'Core', context: 'Regression, Classification models, Sklearn pipelines' },
    { name: 'Predictive modeling', level: 'Advanced', context: 'Forecasting, Trend analysis, Business impact' },
    { name: 'MLOps', level: 'Working', context: 'Model versioning, Deployment, Monitoring' },
    { name: 'Data Storytelling', level: 'Primary', context: 'Insights extraction, Executive reports, Visualization' },
  ]
}

const SkillItem = ({ name, level, context, colorClass }) => {
  return (
    <div className="space-y-1.5 p-3 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-colors">
      <div className="flex justify-between items-center">
        <span className="text-sm font-bold text-slate-800">{name}</span>
        <span className={cn("text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full", colorClass.bg, colorClass.text)}>
          {level}
        </span>
      </div>
      <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
        {context}
      </p>
    </div>
  )
}

const SkillStack = ({ title, icon: Icon, skills, colorClass, highlightColor }) => (
  <div className="dashboard-card flex flex-col h-full hover:shadow-lg transition-shadow border-t-4" style={{ borderColor: highlightColor }}>
    <div className="flex items-center space-x-4 mb-8">
      <div className={`p-2.5 rounded-xl ${colorClass.bg}`}>
        <Icon className={colorClass.text} size={22} />
      </div>
      <div>
        <h3 className="font-bold text-lg leading-none">{title}</h3>
        <p className="text-[10px] text-muted uppercase font-bold tracking-widest mt-1">Toolkit v2.1</p>
      </div>
    </div>
    
    <div className="space-y-4 flex-1 mt-4">
      {skills.map((skill, i) => (
        <SkillItem 
          key={i} 
          {...skill} 
          colorClass={colorClass} 
        />
      ))}
    </div>
  </div>
)

export function Skills() {
  return (
    <section id="skills" className="space-y-12 py-12">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div className="space-y-4">
          <h2 className="text-3xl font-heading font-bold">Technical Arsenal</h2>
          <div className="h-1 w-20 bg-primary rounded-full" />
        </div>
        <p className="max-w-md text-sm text-muted">
          A professional engineering toolkit focused on building intelligence and extracting value from complex data systems.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <SkillStack 
          title="Data Analytics" 
          icon={Database} 
          skills={skillData.analytics}
          highlightColor="#10B981"
          colorClass={{ text: 'text-secondary', bg: 'bg-secondary/10', bar: 'bg-secondary' }}
        />
        <SkillStack 
          title="Full Stack" 
          icon={Layout} 
          skills={skillData.fullstack}
          highlightColor="#2563EB"
          colorClass={{ text: 'text-primary', bg: 'bg-primary/10', bar: 'bg-primary' }}
        />
        <SkillStack 
          title="AI / ML Intelligence" 
          icon={BrainCircuit} 
          skills={skillData.ai}
          highlightColor="#8B5CF6"
          colorClass={{ text: 'text-purple-600', bg: 'bg-purple-100', bar: 'bg-purple-500' }}
        />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="dashboard-card bg-slate-900 border-none p-8 relative overflow-hidden group"
      >
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
           <div className="space-y-2">
              <h3 className="text-xl font-bold text-white">System Architecture Mastery</h3>
              <p className="text-slate-400 text-sm max-w-lg">
                Beyond individual tools, the focus is on how these technologies interact to create scalable, data-driven solutions.
              </p>
           </div>
           <div className="flex flex-wrap justify-center md:justify-end gap-3">
              {['Vercel', 'GitHub Actions', 'Power BI Service', 'Docker'].map(tag => (
                <span key={tag} className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs font-bold text-slate-300 group-hover:bg-white/10 transition-colors">
                  {tag}
                </span>
              ))}
           </div>
        </div>
        <div className="absolute top-0 right-0 p-12 opacity-5 scale-150 group-hover:rotate-12 transition-transform">
           <Database size={120} className="text-white" />
        </div>
      </motion.div>
    </section>
  )
}
