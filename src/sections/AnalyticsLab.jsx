import React, { useState, useEffect } from 'react'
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
import { cn } from '../utils/cn'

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

const NODES = [
  { city: 'London', region: 'UK-WEST-1', x: '45%', y: '15%' },
  { city: 'New York', region: 'US-EAST-1', x: '25%', y: '30%' },
  { city: 'Lagos', region: 'AF-WEST-1', x: '48%', y: '55%' },
  { city: 'Tokyo', region: 'AP-NE-1', x: '85%', y: '25%' },
  { city: 'San Francisco', region: 'US-WEST-2', x: '10%', y: '25%' },
]

function NodeTraffic() {
  const [activeNodes, setActiveNodes] = useState(NODES.map(n => ({ ...n, status: 'healthy', load: 12 })))

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveNodes(prev => prev.map(node => {
        if (Math.random() > 0.8) {
          const statuses = ['healthy', 'latency', 'heavy']
          return { 
            ...node, 
            status: statuses[Math.floor(Math.random() * statuses.length)],
            load: Math.floor(Math.random() * 90) + 10
          }
        }
        return node
      }))
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="w-full h-[280px] relative bg-slate-900 rounded-2xl border border-slate-800 p-6 overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 opacity-20" 
           style={{ backgroundImage: 'radial-gradient(#2E3A5A 0.5px, transparent 0.5px)', backgroundSize: '15px 15px' }} />
      
      <div className="relative z-10 flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
           <Activity size={14} className="text-emerald-500" />
           <span className="text-[10px] font-black uppercase text-emerald-500 tracking-[0.2em]">Global Node Traffic</span>
        </div>
        <div className="text-[9px] font-bold text-slate-500 uppercase">Routing: Active</div>
      </div>

      <div className="relative h-[180px] w-full border border-slate-800/50 rounded-xl bg-slate-950/50">
         {activeNodes.map((node, i) => (
           <motion.div
             key={node.city}
             className="absolute"
             style={{ left: node.x, top: node.y }}
             initial={false}
           >
             <div className="relative flex items-center justify-center">
                <motion.div 
                  animate={{ scale: [1, 2, 1], opacity: [0.3, 0.1, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className={cn(
                    "absolute w-6 h-6 rounded-full",
                    node.status === 'healthy' ? 'bg-emerald-500' : node.status === 'latency' ? 'bg-amber-500' : 'bg-rose-500'
                  )}
                />
                <div className={cn(
                  "w-1.5 h-1.5 rounded-full",
                  node.status === 'healthy' ? 'bg-emerald-500' : node.status === 'latency' ? 'bg-amber-500' : 'bg-rose-500'
                )} />
             </div>
             <div className="absolute top-4 left-1/2 -translate-x-1/2 flex flex-col items-center whitespace-nowrap">
                <span className="text-xs font-bold text-slate-400">{node.city}</span>
                <span className="text-[10px] font-medium text-slate-600 uppercase tracking-tighter">{node.load}% LOAD</span>
             </div>
           </motion.div>
         ))}
      </div>

      <div className="absolute bottom-4 left-6 flex items-center gap-4">
         <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span className="text-[10px] font-bold text-slate-500 uppercase">Optimal</span>
         </div>
         <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
            <span className="text-[8px] font-bold text-slate-500 uppercase">Degraded</span>
         </div>
         <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-rose-500" />
            <span className="text-[8px] font-bold text-slate-500 uppercase">Critical</span>
         </div>
      </div>
    </div>
  )
}

export function AnalyticsLab() {
  return (
    <section id="analytics" className="space-y-16 py-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div className="space-y-4">
          <h2 className="text-3xl font-heading font-bold text-slate-900">Interactive Data Experiments</h2>
          <div className="h-1.5 w-20 bg-secondary rounded-full" />
        </div>
        <p className="max-w-md text-sm text-slate-500 font-medium leading-relaxed">
          A showcase of predictive models, segmentation explorers, and optimization dashboards built to generate actionable business intelligence.
        </p>
      </div>

      {/* Developer Pulse Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Global Node Traffic replaces Radar Chart */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="col-span-1 shadow-2xl"
        >
          <NodeTraffic />
        </motion.div>

        {/* Git Activity Area */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="dashboard-card flex flex-col col-span-1 md:col-span-2"
        >
          <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
            <div className="flex items-center space-x-2 shrink-0">
               <Github size={16} className="text-slate-900" />
               <h3 className="text-xs font-bold uppercase tracking-widest leading-normal">Coding Frequency (System Pulse)</h3>
            </div>
            <div className="flex flex-col items-start sm:items-end shrink-0">
               <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5 text-xs text-muted">
                     <div className="w-2 h-2 rounded-full bg-green-500" />
                     <span>Simulation Active</span>
                  </div>
                  <div className="text-xs font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full border border-green-100">+15% avg</div>
               </div>
               <p className="text-[11px] text-muted font-medium mt-1">Data modeled from weekly Sprint velocity</p>
            </div>
          </div>
          <div className="flex-1 w-full h-[200px] relative min-w-0">
             <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={activityData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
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
                   <Area 
                     type="monotone" 
                     dataKey="commits" 
                     stroke="#10B981" 
                     fillOpacity={1} 
                     fill="url(#gitColor)" 
                     strokeWidth={3} 
                     animationDuration={1500}
                     animationBegin={500}
                   />
                </AreaChart>
             </ResponsiveContainer>
             <div className="absolute top-0 right-0 p-3 bg-slate-50 rounded-xl border border-border/50 max-w-[180px]">
                <p className="text-xs text-slate-600 italic">"Development velocity remains high, with consistent output peaking on Fri during weekly sprint closures."</p>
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
                  <p className="text-xs uppercase font-bold text-slate-400 tracking-widest">Model Accuracy Dashboard</p>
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
