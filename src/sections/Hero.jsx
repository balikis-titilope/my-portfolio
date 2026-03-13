import React, { useEffect, useState } from 'react'
import { motion, useSpring, useTransform, animate } from 'framer-motion'
import { 
  Plus, 
  Database, 
  BrainCircuit, 
  Clock, 
  ArrowUpRight,
  ChevronRight,
  Sparkles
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

export function Hero() {
  return (
    <section id="hero" className="space-y-12">
      {/* Welcome Banner */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-xs font-bold text-primary uppercase tracking-widest">Intelligence System Online</span>
          </div>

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
              <h2 className="text-xl font-heading font-bold flex items-center gap-2">
                Hello, I'm Balqees
                <span className="animate-bounce">👋</span>
              </h2>
              <p className="text-primary font-bold text-sm uppercase tracking-widest">AI & Data Developer</p>
            </div>
          </div>

          <h1 className="text-5xl lg:text-6xl font-heading font-bold leading-tight">
            I build <span className="text-primary">intelligent</span> products & extract <span className="text-secondary">insights</span> from data.
          </h1>
          
          <p className="text-lg text-muted max-w-xl leading-relaxed">
            Specialized in bridging the gap between sophisticated AI models and beautiful, functional full-stack applications.
          </p>

          <div className="flex items-center space-x-4">
            <a href="#projects" className="btn-primary flex items-center space-x-2">
              <span>View Projects</span>
              <ArrowUpRight size={18} />
            </a>
            <a href="#contact" className="btn-outline flex items-center space-x-2">
              <span>Contact Me</span>
              <ChevronRight size={18} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative"
        >
          {/* Interactive Growth Chart */}
          <div className="dashboard-card h-[320px] p-8 overflow-hidden relative group bg-gradient-to-br from-white to-slate-50">
             <div className="flex items-center justify-between mb-8">
                <div className="space-y-1">
                   <h3 className="text-[10px] font-bold uppercase tracking-widest text-muted">Technical Deliveries</h3>
                   <p className="text-sm font-bold">Projects Built Over Time</p>
                   <p className="text-[10px] text-muted italic mt-1">End-to-end applications and ML models deployed</p>
                </div>
                <div className="p-2 bg-primary/5 rounded-lg">
                   <Sparkles className="text-primary" size={16} />
                </div>
             </div>
             
             <div className="h-full w-full">
                <ResponsiveContainer width="100%" height="70%">
                   <AreaChart data={growthData}>
                      <defs>
                         <linearGradient id="colorGrowth" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#2563EB" stopOpacity={0.1}/>
                            <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                         </linearGradient>
                      </defs>
                      <Tooltip 
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 8px 30px rgba(0,0,0,0.05)' }}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="projects" 
                        stroke="#2563EB" 
                        strokeWidth={3} 
                        fill="url(#colorGrowth)" 
                      />
                   </AreaChart>
                </ResponsiveContainer>
             </div>
          </div>
          
          {/* Floating indicator */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-6 -right-6 glass-card p-4 hidden md:block border-primary/20"
          >
             <div className="flex items-center space-x-3">
                <div className="p-2 bg-green-100 rounded-lg">
                   <Plus className="text-green-600" size={20} />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-muted">Retention</p>
                  <p className="text-lg font-bold text-foreground">+12%</p>
                </div>
             </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 + (index * 0.1) }}
            className="dashboard-card group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={cn("p-2 rounded-xl", stat.bg)}>
                <stat.icon className={stat.color} size={24} />
              </div>
              <ArrowUpRight className="text-muted group-hover:text-primary transition-colors" size={16} />
            </div>
            <h3 className="text-3xl font-heading font-bold text-foreground">
              <AnimatedCounter from={0} to={stat.value} suffix={stat.suffix} />
            </h3>
            <p className="text-sm text-muted font-medium mt-1">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
