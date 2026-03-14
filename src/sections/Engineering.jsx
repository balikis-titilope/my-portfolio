import React from 'react'
import { motion } from 'framer-motion'
import { LayoutDashboard, Shield, Cpu, Zap } from 'lucide-react'

const engineeringSpecs = [
  { icon: LayoutDashboard, title: 'Architecture', desc: 'Modular, component-driven development with Vite + React.' },
  { icon: Shield, title: 'Performance', desc: 'Bespoke SVG-based data visualizations for <100ms interaction latency.' },
  { icon: Cpu, title: 'API Strategy', desc: 'RESTful integrations with robust error handling and caching.' },
  { icon: Zap, title: 'Optimization', desc: 'Tree-shaking and dynamic imports for optimal bundle size.' }
]

export function Engineering() {
  return (
    <section id="engineering" className="space-y-12 py-12">
      <div className="dashboard-card bg-[#0F172A] border-none p-6 md:p-12 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
           <Cpu size={200} className="text-blue-400" />
        </div>
        
        <div className="relative z-10 space-y-8 max-w-2xl">
          <div className="space-y-2">
            <h2 className="text-2xl font-heading font-bold text-white uppercase tracking-widest">Engineering Philosophy</h2>
            <p className="text-blue-400 font-mono text-sm leading-relaxed">
              &gt; Building intelligent web applications and transforming data into strategic insights.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
            {engineeringSpecs.map((spec, i) => (
              <div key={i} className="space-y-3">
                <div className="flex items-center space-x-3">
                   <spec.icon size={20} className="text-secondary" />
                   <h3 className="font-bold text-slate-200">{spec.title}</h3>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {spec.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-4 flex items-center space-x-6">
             <div className="flex flex-col">
                <span className="text-2xl font-bold text-white">99.9%</span>
                <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Reliability Goal</span>
             </div>
             <div className="w-px h-10 bg-slate-800" />
             <div className="flex flex-col">
                <span className="text-2xl font-bold text-white">&lt;2s</span>
                <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">LCP Target</span>
             </div>
          </div>
        </div>
      </div>
    </section>
  )
}
