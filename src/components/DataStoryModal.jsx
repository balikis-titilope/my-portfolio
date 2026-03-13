import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Database, Search, Target, CheckCircle2, TrendingUp, ArrowRight } from 'lucide-react'

export function DataStoryModal({ isOpen, onClose, project }) {
  if (!project) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[70]"
          />
          <div className="fixed inset-0 z-[80] overflow-y-auto pointer-events-none flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl overflow-hidden pointer-events-auto border border-border"
            >
              <div className="relative h-48 bg-slate-900 flex items-center justify-center overflow-hidden">
                 <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
                 <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20" />
                 <button 
                  onClick={onClose}
                  className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
                 >
                   <X size={20} />
                 </button>
                 <div className="relative text-center space-y-2">
                    <p className="text-secondary font-bold text-xs uppercase tracking-[0.3em]">Deep Dive Case Study</p>
                    <h2 className="text-3xl font-heading font-bold text-white">{project.title}</h2>
                 </div>
              </div>

              <div className="p-10 space-y-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2 text-primary">
                        <Target size={18} />
                        <h3 className="font-bold uppercase tracking-widest text-xs">The Problem</h3>
                      </div>
                      <p className="text-muted leading-relaxed">{project.details.problem}</p>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2 text-secondary">
                        <Database size={18} />
                        <h3 className="font-bold uppercase tracking-widest text-xs">The Dataset</h3>
                      </div>
                      <p className="text-muted leading-relaxed">{project.details.dataset}</p>
                    </div>
                  </div>

                  <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 space-y-4">
                    <h3 className="font-bold text-sm flex items-center space-x-2">
                      <Search size={16} className="text-primary" />
                      <span>Approach</span>
                    </h3>
                    <ul className="space-y-3">
                      {project.details.approach.map((step, i) => (
                        <li key={i} className="flex items-start space-x-3 text-sm text-muted">
                           <span className="flex-shrink-0 w-5 h-5 bg-white border border-border rounded flex items-center justify-center text-[10px] font-bold text-primary">{i+1}</span>
                           <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="flex items-center space-x-2 text-primary">
                    <TrendingUp size={18} />
                    <h3 className="font-bold uppercase tracking-widest text-xs">Key Insights</h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {project.details.insights.map((insight, i) => (
                      <div key={i} className="flex items-start space-x-3 bg-blue-50/50 p-4 rounded-xl border border-blue-100/50">
                        <CheckCircle2 size={16} className="text-primary shrink-0 mt-0.5" />
                        <p className="text-sm text-slate-700 font-medium">{insight}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-border flex items-center justify-between">
                   <div className="space-y-1">
                      <p className="text-[10px] uppercase font-bold text-muted tracking-widest">Business Impact</p>
                      <p className="text-sm font-semibold text-secondary">{project.details.impact}</p>
                   </div>
                   <a 
                      href={project.links?.demo || '#'} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="btn-primary group flex items-center"
                   >
                      <span>Live Dashboard</span>
                      <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                   </a>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}
