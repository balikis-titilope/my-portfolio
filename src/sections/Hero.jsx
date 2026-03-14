import React, { useEffect, useState } from 'react'
import { motion, useSpring, useTransform, animate } from 'framer-motion'
import { 
  Plus, 
  Database, 
  BrainCircuit, 
  Clock, 
  ArrowUpRight,
  ChevronRight,
  Sparkles,
  Terminal
} from 'lucide-react'
import { 
  AreaChart, 
  Area, 
  Tooltip, 
  ResponsiveContainer,
  XAxis
} from 'recharts'
import { cn } from '../utils/cn'

const stats = [
  { label: 'Intelligent Products', value: 12, suffix: '+', icon: Plus, color: 'text-primary', bg: 'bg-primary/10' },
  { label: 'Analytical Deep Dives', value: 25, suffix: '+', icon: Database, color: 'text-secondary', bg: 'bg-secondary/10' },
  { label: 'ML Models Deployment', value: 8, suffix: '', icon: BrainCircuit, color: 'text-purple-600', bg: 'bg-purple-100' },
  { label: 'Years of Engineering', value: 4, suffix: '', icon: Clock, color: 'text-orange-600', bg: 'bg-orange-100' },
]

const growthData = [
  { month: 'Jan', projects: 2 },
  { month: 'Feb', projects: 3 },
  { month: 'Mar', projects: 5 },
  { month: 'Apr', projects: 4 },
  { month: 'May', projects: 7 },
  { month: 'Jun', projects: 9 },
  { month: 'Jul', projects: 12 },
]

function AnimatedCounter({ from, to, suffix, duration = 2 }) {
  const [count, setCount] = useState(from)

  useEffect(() => {
    const controls = animate(from, to, {
      duration,
      onUpdate(value) {
        setCount(Math.round(value))
      },
    })
    return () => controls.stop()
  }, [from, to, duration])

  return (
    <span className="flex items-center">
      {count}
      {suffix}
    </span>
  )
}

const LOG_VARIANTS = [
  'Node.js runtime initialized',
  'PostgreSQL connection pool ready',
  'Inference engine: Warmup sequence complete',
  'System heartbeat: healthy',
  'Deploying v2.4.1 to production...',
  'Processing 42.1k inbound signals',
  'Optimization routine: +4.2% efficiency',
  'Auth gateway: JWT handshake verified',
  'Vercel build: SUCCESS (delta: 14s)'
]

export function Hero() {
  const [logs, setLogs] = useState([
    'System kernel v2.4.0 online',
    'Initializing intelligence hub...'
  ])

  useEffect(() => {
    const interval = setInterval(() => {
      setLogs(prev => {
        const newLog = LOG_VARIANTS[Math.floor(Math.random() * LOG_VARIANTS.length)]
        return [...prev.slice(-3), `> ${newLog}`]
      })
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="hero" className="space-y-12">
      {/* Live Data Badge */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-center lg:justify-start"
      >
        <div className="inline-flex items-center space-x-3 px-4 py-2 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <div className="flex flex-col">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest leading-none">System Status: Active</span>
            <span className="text-[11px] text-slate-400 font-medium mt-0.5">Building AI-driven analytics products • March 2026</span>
          </div>
        </div>
      </motion.div>

      {/* Welcome Banner */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <div className="flex items-center space-x-6">
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-secondary rounded-full blur opacity-30 group-hover:opacity-60 transition duration-1000 group-hover:duration-200"></div>
              <img 
                src="/balqees_avatar.png" 
                alt="Balqees" 
                className="relative w-20 h-20 rounded-full border-2 border-white object-cover shadow-xl"
              />
            </div>
            <div className="space-y-1">
              <h2 className="text-xl font-heading font-bold flex items-center gap-2 text-slate-900">
                Hello, I'm Balqees
                <span className="animate-bounce">👋</span>
              </h2>
              <p className="text-primary font-bold text-sm uppercase tracking-widest text-shadow-sm">AI & Data Developer</p>
            </div>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold leading-tight text-slate-900">
            I build <span className="text-primary">intelligent</span> products & extract <span className="text-secondary font-extrabold italic">insights</span> from data.
          </h1>
          
          <p className="text-lg text-muted max-w-xl leading-relaxed font-medium">
            Specialized in bridging the gap between sophisticated AI models and beautiful, functional full-stack applications.
          </p>

          <div className="flex items-center space-x-4 pt-2">
            <a href="#projects" className="btn-primary flex items-center space-x-2 shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all">
              <span>View Projects</span>
              <ArrowUpRight size={18} />
            </a>
            <a href="#contact" className="btn-outline flex items-center space-x-2 border-slate-200 hover:bg-slate-50 transition-all">
              <span>Contact Me</span>
              <ChevronRight size={18} />
            </a>
          </div>

          {/* Currently Exploring */}
          <div className="pt-6 space-y-3">
             <div className="flex items-center gap-2">
                <Sparkles className="text-secondary" size={14} />
                <h4 className="text-xs uppercase font-bold text-slate-400 tracking-[0.2em]">Currently Exploring</h4>
             </div>
             <div className="flex flex-wrap gap-2">
                {[
                  'AI-powered analytics dashboards',
                  'Predictive modeling pipelines',
                  'Real-time data products'
                ].map((item, i) => (
                  <motion.span 
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className="px-3 py-1.5 bg-slate-50 border border-slate-100 rounded-lg text-xs font-bold text-slate-600 flex items-center gap-1.5"
                  >
                    <div className="w-1 h-1 rounded-full bg-secondary" />
                    {item}
                  </motion.span>
                ))}
             </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative"
        >
          {/* Interactive Growth Chart */}
          <div className="dashboard-card h-[350px] p-6 md:p-8 overflow-hidden relative group bg-gradient-to-br from-white to-slate-50 border border-slate-100 shadow-2xl">
             <div className="flex items-center justify-between mb-8">
                <div className="space-y-1">
                   <h3 className="text-xs font-bold uppercase tracking-widest text-muted">Technical Deliveries</h3>
                   <p className="text-base font-bold text-slate-900">Projects Built Over Time</p>
                </div>
                <div className="p-2 bg-primary/5 rounded-lg border border-primary/10">
                   <Sparkles className="text-primary" size={16} />
                </div>
             </div>
             
             <div className="h-[140px] w-full min-w-0">
                <ResponsiveContainer width="100%" height="100%">
                   <AreaChart data={growthData} margin={{ top: 20, right: 5, left: 5, bottom: 5 }}>
                      <defs>
                         <linearGradient id="colorGrowth" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#2563EB" stopOpacity={0.15}/>
                            <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                         </linearGradient>
                      </defs>
                      <Tooltip 
                        contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 40px rgba(0,0,0,0.1)', padding: '12px' }}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="projects" 
                        stroke="#2563EB" 
                        strokeWidth={4} 
                        fill="url(#colorGrowth)" 
                        animationDuration={1500}
                        animationBegin={800}
                      />
                   </AreaChart>
                </ResponsiveContainer>
             </div>

             {/* Live Logs Widget */}
             <div className="mt-8 border-t border-slate-100 pt-6">
                <div className="flex items-center justify-between mb-3">
                   <div className="flex items-center gap-2">
                      <Terminal size={12} className="text-slate-400" />
                      <span className="text-xs uppercase font-black text-slate-400 tracking-widest">System Event Logs</span>
                   </div>
                   <div className="flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-xs font-bold text-emerald-500 uppercase">Live</span>
                   </div>
                </div>
                <div className="space-y-1.5 font-mono">
                   {logs.map((log, i) => (
                      <motion.p 
                        key={i}
                        initial={{ opacity: 0, x: -5 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-xs text-slate-500 font-medium leading-none"
                      >
                         {log}
                      </motion.p>
                   ))}
                </div>
             </div>
          </div>
          
          {/* Floating indicator */}
          <motion.div 
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-6 right-4 glass-card p-4 hidden md:block border-primary/20 backdrop-blur-xl shadow-2xl"
          >
             <div className="flex items-center space-x-3">
                <div className="p-2 bg-emerald-100 rounded-xl">
                   <Plus className="text-emerald-600" size={20} />
                </div>
                <div>
                  <p className="text-xs uppercase font-bold text-muted tracking-widest">Retention</p>
                  <p className="text-xl font-bold text-foreground">+12%</p>
                </div>
             </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="dashboard-card group hover:scale-[1.02] hover:shadow-2xl transition-all cursor-default border border-slate-100"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={cn("p-2 rounded-xl", stat.bg)}>
                <stat.icon className={stat.color} size={24} />
              </div>
              <ArrowUpRight className="text-muted group-hover:text-primary transition-colors translate-x-1 -translate-y-1" size={16} />
            </div>
            <h3 className="text-3xl font-heading font-bold text-slate-900">
              <AnimatedCounter from={0} to={stat.value} suffix={stat.suffix} />
            </h3>
            <p className="text-sm text-muted font-bold uppercase tracking-widest mt-1.5">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
