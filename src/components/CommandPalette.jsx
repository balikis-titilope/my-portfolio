import React, { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Command, X, ArrowRight, LayoutDashboard, User, Code2, Briefcase, FolderLock, LineChart, BookOpen, Terminal } from 'lucide-react'

const commands = [
  { id: 'hero', name: 'Dashboard', icon: LayoutDashboard, category: 'Navigation' },
  { id: 'profile', name: 'Profile', icon: User, category: 'Navigation' },
  { id: 'skills', name: 'Skills', icon: Code2, category: 'Navigation' },
  { id: 'solutions', name: 'Solutions', icon: Briefcase, category: 'Navigation' },
  { id: 'projects', name: 'Project Lab', icon: FolderLock, category: 'Navigation' },
  { id: 'story', name: 'Data Story Timeline', icon: BookOpen, category: 'Navigation' },
  { id: 'analytics', name: 'Analytics Lab', icon: LineChart, category: 'Navigation' },
  { id: 'insights', name: 'Insights / Blog', icon: BookOpen, category: 'Navigation' },
  { id: 'contact', name: 'Contact Console', icon: Terminal, category: 'Navigation' },
  { id: 'case-study', name: 'Featured: Customer Satisfaction', icon: LineChart, category: 'Featured' },
]

export function CommandPalette({ activeTab, onSelect }) {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setIsOpen((open) => !open)
      }
      if (e.key === 'Escape') {
        setIsOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const filteredCommands = query === ''
    ? commands
    : commands.filter((cmd) =>
        cmd.name.toLowerCase().includes(query.toLowerCase())
      )

  const handleSelect = (id) => {
    onSelect(id)
    setIsOpen(false)
    setQuery('')
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50"
          />
          <div className="fixed inset-0 z-[60] flex items-start justify-center pt-[15vh] pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              className="w-full max-w-xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-border pointer-events-auto"
            >
              <div className="flex items-center px-4 py-3 border-b border-border bg-slate-50/50">
                <Search className="text-muted mr-3" size={20} />
                <input
                  autoFocus
                  className="flex-1 bg-transparent border-none outline-none text-foreground placeholder:text-muted/60 text-sm py-2"
                  placeholder="Search sections or run command... (e.g. 'projects')"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                <div className="flex items-center space-x-1.5 px-2 py-1 bg-white border border-border rounded-md shadow-sm">
                  <span className="text-[10px] font-bold text-muted uppercase tracking-tighter">ESC</span>
                </div>
              </div>

              <div className="max-h-[350px] overflow-y-auto p-2 scroll-smooth">
                {filteredCommands.length > 0 ? (
                  <div className="space-y-1">
                    {filteredCommands.map((cmd) => (
                      <button
                        key={cmd.id}
                        onClick={() => handleSelect(cmd.id)}
                        className="w-full flex items-center p-3 rounded-xl transition-all hover:bg-primary/5 active:scale-[0.98] group text-left"
                      >
                        <div className="p-2 bg-slate-100 rounded-lg group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                          <cmd.icon size={18} />
                        </div>
                        <div className="ml-4 flex-1">
                          <p className="text-sm font-semibold text-foreground">{cmd.name}</p>
                          <p className="text-[10px] text-muted uppercase tracking-widest font-medium">{cmd.category}</p>
                        </div>
                        <ArrowRight size={16} className="text-muted opacity-0 group-hover:opacity-100 transition-all transform -translate-x-2 group-hover:translate-x-0" />
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="py-12 text-center space-y-3">
                    <p className="text-sm text-muted">No commands found for "{query}"</p>
                    <button onClick={() => setQuery('')} className="text-xs text-primary font-bold uppercase tracking-widest">Clear search</button>
                  </div>
                )}
              </div>

              <div className="px-5 py-3 border-t border-border bg-slate-50/50 flex items-center justify-between">
                 <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                       <Command size={12} className="text-muted" />
                       <span className="text-[10px] font-bold text-muted uppercase">K</span>
                    </div>
                    <span className="text-[10px] text-muted/60 font-medium">to toggle</span>
                 </div>
                 <div className="text-[10px] text-muted font-heading font-medium tracking-tight">Balqees Intelligence Hub v2.1.0</div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}
