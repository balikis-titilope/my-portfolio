import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Database, 
  LayoutDashboard, 
  BrainCircuit,
  Info,
  ChevronRight,
  ArrowUpRight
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

const SkillItem = ({ name, percent, capabilities, colorClass }) => {
  return (
    <div className="space-y-3 p-4 rounded-2xl hover:bg-white hover:shadow-xl hover:shadow-slate-200/50 border border-transparent hover:border-slate-100 transition-all group">
      <div className="space-y-2">
        <div className="flex justify-between items-end">
          <span className="text-sm font-bold text-slate-800">{name}</span>
          <span className="text-[10px] font-black text-slate-400 tabular-nums">{percent}%</span>
        </div>
        <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: `${percent}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className={cn("h-full rounded-full", colorClass.bar)}
          />
        </div>
      </div>
      
      {capabilities && (
        <div className="flex flex-wrap gap-1.5">
          {capabilities.map((cap, i) => (
            <span key={i} className="text-[9px] font-bold text-slate-500 uppercase tracking-tight">
              {cap} {i < capabilities.length - 1 && "•"}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

const SkillStack = ({ title, icon: Icon, skills, colorClass, highlightColor, tags }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="dashboard-card flex flex-col h-full hover:shadow-2xl transition-all border-t-4 group" 
    style={{ borderColor: highlightColor }}
  >
    <div className="flex items-center justify-between mb-8">
      <div className="flex items-center space-x-4">
        <div className={`p-2.5 rounded-xl ${colorClass.bg} group-hover:scale-110 transition-transform`}>
          <Icon className={colorClass.text} size={22} />
        </div>
        <div>
          <h3 className="font-bold text-lg leading-none text-slate-900">{title}</h3>
          <p className="text-[10px] text-muted uppercase font-bold tracking-widest mt-1">Toolkit v2.4</p>
        </div>
      </div>
      <ArrowUpRight className="text-slate-200 group-hover:text-primary transition-colors" size={20} />
    </div>
    
    <div className="space-y-2 flex-1">
      {skills.map((skill, i) => (
        <SkillItem 
          key={i} 
          {...skill} 
          colorClass={colorClass} 
        />
      ))}
    </div>

    <div className="mt-8 pt-6 border-t border-slate-100">
       <div className="flex items-center gap-2 mb-3">
          <Info size={12} className="text-slate-400" />
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Capabilities</span>
       </div>
       <div className="flex flex-wrap gap-2">
          {tags.map(tag => (
            <span key={tag} className="px-2.5 py-1 bg-slate-50 border border-slate-100 rounded-lg text-[10px] font-bold text-slate-600">
              {tag}
            </span>
          ))}
       </div>
    </div>
  </motion.div>
)

export function Skills() {
  const analyticsSkills = [
    { name: 'Python', percent: 95, capabilities: ['Automation', 'Scraping', 'ML'] },
    { name: 'SQL', percent: 90, capabilities: ['Optimization', 'Architecture'] },
    { name: 'Pandas', percent: 92, capabilities: ['EDA', 'Profiling'] },
    { name: 'Power BI', percent: 85, capabilities: ['DAX', 'Storytelling'] },
  ]

  const fullstackSkills = [
    { name: 'React', percent: 90, capabilities: ['Next.js', 'Framer Motion'] },
    { name: 'Node.js', percent: 85, capabilities: ['Express', 'Auth'] },
    { name: 'Tailwind CSS', percent: 95, capabilities: ['Layouts', 'Systems'] },
    { name: 'API Design', percent: 88, capabilities: ['REST', 'Performance'] },
  ]

  const aiSkills = [
    { name: 'Scikit-Learn', percent: 85, capabilities: ['Pipelines', 'Tuning'] },
    { name: 'Predictive modeling', percent: 90, capabilities: ['Ensembles', 'Forecasting'] },
    { name: 'MLOps', percent: 80, capabilities: ['Versioning', 'Deployment'] },
    { name: 'Data Storytelling', percent: 95, capabilities: ['Dashboards', 'Reports'] },
  ]

  return (
    <section id="skills" className="space-y-12 py-12">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div className="space-y-4">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h2 className="text-3xl font-heading font-bold text-slate-900">Technical Arsenal</h2>
            <div className="h-1.5 w-20 bg-primary rounded-full" />
          </motion.div>
        </div>
        <p className="max-w-md text-sm text-slate-500 font-medium">
          A professional engineering toolkit focused on building intelligence and extracting value from complex data systems.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        <SkillStack 
          title="Data Analytics" 
          icon={Database} 
          skills={analyticsSkills}
          tags={['EDA', 'Feature Engineering', 'Data Storytelling']}
          highlightColor="#10B981"
          colorClass={{ text: 'text-secondary', bg: 'bg-secondary/10', bar: 'bg-secondary' }}
        />
        <SkillStack 
          title="Full Stack" 
          icon={LayoutDashboard} 
          skills={fullstackSkills}
          tags={['Frontend Architecture', 'Backend Systems', 'UI/UX']}
          highlightColor="#2563EB"
          colorClass={{ text: 'text-primary', bg: 'bg-primary/10', bar: 'bg-primary' }}
        />
        <SkillStack 
          title="AI / ML Intelligence" 
          icon={BrainCircuit} 
          skills={aiSkills}
          tags={['Data Modeling', 'Model Evaluation', 'Insights Extraction']}
          highlightColor="#8B5CF6"
          colorClass={{ text: 'text-purple-600', bg: 'bg-purple-100', bar: 'bg-purple-500' }}
        />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="dashboard-card bg-slate-900 border-none p-10 relative overflow-hidden group shadow-2xl"
      >
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
           <div className="space-y-3">
              <h3 className="text-2xl font-bold text-white">System Architecture Mastery</h3>
              <p className="text-slate-400 text-sm max-w-lg leading-relaxed font-medium">
                Beyond individual tools, the focus is on how these technologies interact to create scalable, data-driven solutions for modern enterprises.
              </p>
           </div>
           <div className="flex flex-wrap justify-center md:justify-end gap-3 max-w-sm">
              {['Vercel', 'GitHub Actions', 'Power BI Service', 'Docker', 'AWS', 'PostgreSQL'].map(tag => (
                <span key={tag} className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs font-bold text-slate-300 group-hover:bg-white/10 group-hover:border-white/20 transition-all">
                  {tag}
                </span>
              ))}
           </div>
        </div>
        <div className="absolute top-0 right-0 p-12 opacity-[0.03] scale-150 group-hover:rotate-12 group-hover:scale-[1.7] transition-all duration-700">
           <Database size={160} className="text-white" />
        </div>
      </motion.div>
    </section>
  )
}
