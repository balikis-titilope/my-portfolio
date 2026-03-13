import React from 'react'
import { motion } from 'framer-motion'
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  BarChart, 
  Bar,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts'
import { Info, Github, Cpu, BookOpen, Activity, Sparkles } from 'lucide-react'

// Mock Data for Developer Pulse
const techUsage = [
  { subject: 'React', A: 120, fullMark: 150 },
  { subject: 'Python', A: 140, fullMark: 150 },
  { subject: 'SQL', A: 110, fullMark: 150 },
  { subject: 'AI/ML', A: 130, fullMark: 150 },
  { subject: 'Node.js', A: 90, fullMark: 150 },
  { subject: 'UI/UX', A: 100, fullMark: 150 },
]

const activityData = [
  { day: 'Mon', commits: 5 },
  { day: 'Tue', commits: 8 },
  { day: 'Wed', commits: 12 },
  { day: 'Thu', commits: 7 },
  { day: 'Fri', commits: 15 },
  { day: 'Sat', commits: 4 },
  { day: 'Sun', commits: 6 },
]

const focusData = [
  { name: 'AI Models', value: 40, color: '#2563EB' },
  { name: 'Full-Stack', value: 35, color: '#10B981' },
  { name: 'Data viz', value: 25, color: '#8B5CF6' },
]

export function AnalyticsLab() {
  return (
    <section id="analytics" className="space-y-16 py-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div className="space-y-4">
          <h2 className="text-3xl font-heading font-bold">Interactive Data Experiments</h2>
          <div className="h-1 w-20 bg-secondary rounded-full" />
        </div>
        <p className="max-w-md text-sm text-muted">
          A showcase of predictive models, segmentation explorers, and optimization dashboards built to generate actionable business intelligence.
        </p>
      </div>

      {/* Developer Pulse Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Tech Usage Radar */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="dashboard-card flex flex-col items-center"
        >
          <div className="w-full flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
               <Cpu size={16} className="text-primary" />
               <h3 className="text-xs font-bold uppercase tracking-widest">Tech Usage Architecture</h3>
            </div>
            <div className="p-1 px-2 bg-blue-50 border border-blue-100 rounded text-[9px] text-primary font-bold">Relative Mastery %</div>
          </div>
          <div className="w-full h-[250px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={techUsage}>
                <PolarGrid stroke="#E2E8F0" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: '#64748B' }} />
                <Radar
                  name="Proficiency"
                  dataKey="A"
                  stroke="#2563EB"
                  fill="#2563EB"
                  fillOpacity={0.2}
                />
              </RadarChart>
            </ResponsiveContainer>
            <div className="absolute bottom-0 right-0 p-2 bg-white/80 backdrop-blur rounded-lg border border-border shadow-sm max-w-[120px]">
               <div className="flex items-center gap-1.5 mb-1">
                  <Sparkles size={10} className="text-primary" />
                  <p className="text-[9px] font-bold text-slate-700">System Insight</p>
               </div>
               <p className="text-[9px] text-muted leading-tight">Balqees shows peak architecture mastery in Python and AI/ML deployments.</p>
            </div>
          </div>
        </motion.div>

        {/* Git Activity Area */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="dashboard-card flex flex-col col-span-1 md:col-span-2"
        >
          <div className="w-full flex items-center justify-between mb-8">
            <div className="flex items-center space-x-2">
               <Github size={16} className="text-slate-900" />
               <h3 className="text-xs font-bold uppercase tracking-widest">Coding Frequency (System Pulse)</h3>
            </div>
            <div className="flex flex-col items-end">
               <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5 text-[10px] text-muted">
                     <div className="w-2 h-2 rounded-full bg-green-500" />
                     <span>Simulation Active</span>
                  </div>
                  <div className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full border border-green-100">+15% avg</div>
               </div>
               <p className="text-[8px] text-muted font-medium mt-1">Data modeled from weekly Sprint velocity</p>
            </div>
          </div>
          <div className="flex-1 w-full h-[200px] relative">
             <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={activityData}>
                   <defs>
                      <linearGradient id="gitColor" x1="0" y1="0" x2="0" y2="1">
                         <stop offset="5%" stopColor="#10B981" stopOpacity={0.1}/>
                         <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                      </linearGradient>
                   </defs>
                   <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                   <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} />
                   <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} width={25} label={{ value: 'Commits', angle: -90, position: 'insideLeft', style: { fontSize: 10, fill: '#94a3b8' } }} />
                   <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 8px 30px rgba(0,0,0,0.05)' }} 
                    cursor={{ stroke: '#10B981', strokeWidth: 2 }}
                   />
                   <Area type="monotone" dataKey="commits" stroke="#10B981" fillOpacity={1} fill="url(#gitColor)" strokeWidth={3} />
                </AreaChart>
             </ResponsiveContainer>
             <div className="absolute top-0 right-0 p-3 bg-slate-50 rounded-xl border border-border/50 max-w-[180px]">
                <p className="text-[10px] text-slate-600 italic">"Development velocity remains high, with consistent output peaking on Fri during weekly sprint closures."</p>
             </div>
          </div>
        </motion.div>
      </div>

      {/* Progress Widgets */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         <div className="dashboard-card p-6 bg-slate-900 text-white border-none relative overflow-hidden group">
            <div className="relative z-10 space-y-4">
               <Activity className="text-secondary" size={20} />
               <div className="space-y-1">
                  <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Model Accuracy Dashboard</p>
                  <p className="text-lg font-bold">Predictive Pipelines</p>
               </div>
               <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: '85%' }}
                    className="h-full bg-secondary"
                  />
               </div>
            </div>
            <div className="absolute top-0 right-0 p-8 transform translate-x-12 -translate-y-12 opacity-10 group-hover:scale-110 transition-transform">
               <Activity size={120} />
            </div>
         </div>

         <div className="dashboard-card p-6 border-secondary/20 relative overflow-hidden group">
            <div className="relative z-10 space-y-4">
               <BookOpen className="text-secondary" size={20} />
               <div className="space-y-1">
                  <p className="text-[10px] uppercase font-bold text-muted tracking-widest">Optimization Efficiency</p>
                  <p className="text-lg font-bold">Algorithm Tuning</p>
               </div>
               <p className="text-xs text-muted">Advanced regression & hyperparameter workflows.</p>
            </div>
         </div>

         <motion.div 
          className="dashboard-card lg:col-span-2 flex items-center justify-between p-6"
          whileHover={{ y: -5 }}
         >
            <div className="space-y-2">
               <h3 className="font-bold flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  Customer Segmentation Explorer
               </h3>
               <p className="text-xs text-muted">Dynamic clustering models separating user cohorts based on interaction data.</p>
            </div>
            <div className="flex -space-x-3">
               {[1,2,3,4].map(i => (
                 <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[10px] font-bold text-primary shadow-sm">
                    {i*25}%
                 </div>
               ))}
            </div>
         </motion.div>
      </div>
    </section>
  )
}
