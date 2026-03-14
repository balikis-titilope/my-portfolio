import React, { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Terminal as TerminalIcon, Send, Wifi, ChevronRight } from 'lucide-react'
import { cn } from '../utils/cn'

export function Contact({ onShowResume }) {
  const [input, setInput] = useState('')
  const [history, setHistory] = useState([
    { type: 'system', text: 'Initializing secure connection...' },
    { type: 'system', text: 'Balqees Intelligence Hub v2.4.0' },
    { type: 'system', text: 'Type "help" to see available commands.' },
  ])
  const scrollRef = useRef(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [history])

  const handleCommand = (e) => {
    e.preventDefault()
    if (!input.trim()) return

    const cmd = input.toLowerCase().trim()
    const newHistory = [...history, { type: 'user', text: `> ${input}` }]

    if (cmd === 'help') {
      newHistory.push({ type: 'system', text: 'Available commands:' })
      newHistory.push({ type: 'system', text: '  projects  → view project lab' })
      newHistory.push({ type: 'system', text: '  skills    → view technical arsenal' })
      newHistory.push({ type: 'system', text: '  resume    → download latest CV' })
      newHistory.push({ type: 'system', text: '  email     → send direct message' })
      newHistory.push({ type: 'system', text: '  linkedin  → social connectivity' })
      newHistory.push({ type: 'system', text: '  clear     → reset terminal' })
    } else if (cmd === 'clear') {
      setHistory([{ type: 'system', text: 'Console cleared. System ready.' }])
      setInput('')
      return
    } else if (cmd === 'projects') {
      newHistory.push({ type: 'system', text: 'Scanning Project Lab... 5 primary engineering works found. Redirecting...' })
      window.location.href = '#projects'
    } else if (cmd === 'skills') {
      newHistory.push({ type: 'system', text: 'Accessing Technical Arsenal... Loading core stack metrics...' })
      window.location.href = '#skills'
    } else if (cmd === 'email') {
      newHistory.push({ type: 'system', text: 'Protocol: SMTP initialized. Target: balqees.dev@intelligence.com' })
      window.location.href = 'mailto:balqees.dev@intelligence.com'
    } else if (cmd === 'linkedin') {
      newHistory.push({ type: 'system', text: 'Connecting to professional network node... peer: linkedin.com/in/balikis-titilope' })
      window.open('https://linkedin.com/in/balikis-titilope', '_blank')
    } else if (cmd === 'resume') {
      newHistory.push({ type: 'system', text: 'Fetching ATS-optimized CV... initiating secure print sequence.' })
      setTimeout(onShowResume, 800)
    } else {
      newHistory.push({ type: 'system', text: `Error: Command "${cmd}" not found in system kernel. Type "help" for a list of valid commands.` })
    }

    setHistory(newHistory)
    setInput('')
  }

  return (
    <section id="contact" className="py-24">
      <div className="max-w-4xl mx-auto space-y-12 px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center space-y-4"
        >
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200">
             <TerminalIcon size={12} className="text-slate-500" />
             <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Interactive Terminal</span>
          </div>
          <h2 className="text-4xl font-heading font-bold text-slate-900">Contact Console</h2>
          <p className="text-slate-500 max-w-lg mx-auto font-medium">Execute commands to connect with the system administrator or explore the digital workspace.</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-[#020617] rounded-3xl border border-slate-800 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] overflow-hidden font-mono"
        >
          {/* Terminal Header */}
          <div className="bg-slate-900/50 px-8 py-4 flex items-center justify-between border-b border-white/5">
             <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-rose-500/90 shadow-lg shadow-rose-500/20" />
                <div className="w-3 h-3 rounded-full bg-amber-500/90 shadow-lg shadow-amber-500/20" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/90 shadow-lg shadow-emerald-500/20" />
                <span className="ml-6 text-[11px] text-slate-500 uppercase font-black tracking-[0.2em] hidden sm:inline">Secure Shell • balqees@node-01</span>
             </div>
             <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                   <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                   <span className="text-[10px] text-emerald-500 uppercase font-black tracking-widest">Online</span>
                </div>
                <Wifi size={16} className="text-slate-600" />
             </div>
          </div>

          {/* Terminal Body */}
          <div 
            ref={scrollRef}
            className="h-[450px] overflow-y-auto p-10 space-y-4 custom-scrollbar bg-gradient-to-b from-transparent to-slate-950/30"
          >
            {history.map((line, i) => (
              <div 
                key={i} 
                className={cn(
                   "animate-in fade-in slide-in-from-left-2 duration-300",
                   line.type === 'user' ? 'text-blue-400' : 'text-slate-400'
                )}
              >
                <p className="text-[13px] leading-relaxed font-medium">
                   {line.type === 'user' ? (
                      <span className="opacity-50 mr-2">$</span>
                   ) : (
                      <span className="text-primary mr-2">➜</span>
                   )}
                   {line.text.replace('> ', '').replace('➜ ', '')}
                </p>
              </div>
            ))}
          </div>

          {/* Terminal Input */}
          <form 
            onSubmit={handleCommand}
            className="bg-slate-900/30 px-6 md:px-10 py-6 flex items-center border-t border-white/5"
          >
            <ChevronRight size={20} className="text-primary mr-4 opacity-50" />
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="bg-transparent border-none outline-none text-white font-mono text-[14px] flex-1 placeholder:text-slate-700 font-bold"
              placeholder="System command_ "
              autoFocus
            />
            <button type="submit" className="ml-4 p-2.5 rounded-xl bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all">
              <Send size={20} />
            </button>
          </form>
        </motion.div>

        <motion.div 
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           viewport={{ once: true }}
           transition={{ delay: 0.5 }}
           className="flex flex-wrap justify-center gap-10 pt-10"
        >
            {[
              { name: 'LinkedIn', url: 'https://linkedin.com/in/balikis-titilope' },
              { name: 'GitHub', url: 'https://github.com/balikis-titilope' },
              { name: 'Email', url: 'mailto:balqees.dev@intelligence.com' },
              { name: 'Resume', onClick: onShowResume }
            ].map(link => (
              link.onClick ? (
                <button 
                  key={link.name} 
                  onClick={link.onClick}
                  className="text-[12px] font-black text-slate-400 hover:text-primary uppercase tracking-[0.2em] flex items-center space-x-3 transition-all group"
                >
                  <div className="w-2 h-2 rounded-full bg-slate-200 group-hover:bg-primary group-hover:scale-150 transition-all" />
                  <span>{link.name}</span>
                </button>
              ) : (
                <a 
                  key={link.name} 
                  href={link.url} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[12px] font-black text-slate-400 hover:text-primary uppercase tracking-[0.2em] flex items-center space-x-3 transition-all group"
                >
                  <div className="w-2 h-2 rounded-full bg-slate-200 group-hover:bg-primary group-hover:scale-150 transition-all" />
                  <span>{link.name}</span>
                </a>
              )
            ))}
        </motion.div>
      </div>
    </section>
  )
}
