import React, { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Terminal as TerminalIcon, Send, Wifi, ChevronRight } from 'lucide-react'

export function Contact({ onShowResume }) {
  const [input, setInput] = useState('')
  const [history, setHistory] = useState([
    { type: 'system', text: 'Initializing secure connection...' },
    { type: 'system', text: 'Balqees Intelligence Hub v2.1.0' },
    { type: 'system', text: 'Type "help" for available commands.' },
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
      newHistory.push({ type: 'system', text: 'Available commands: help, about, skills, works, email, linkedin, resume, message, clear' })
    } else if (cmd === 'clear') {
      setHistory([{ type: 'system', text: 'Console cleared.' }])
      setInput('')
      return
    } else if (cmd === 'about') {
      newHistory.push({ type: 'system', text: 'Balqees: AI Full-Stack Developer & Data Analytics Consultant. Mission: Bridging software and data intelligence.' })
    } else if (cmd === 'message') {
      newHistory.push({ type: 'system', text: 'Redirecting to secure messaging channel... (Coming Soon)' })
    } else if (cmd === 'email') {
      newHistory.push({ type: 'system', text: 'Opening mail client: balqees.dev@intelligence.com' })
    } else if (cmd === 'linkedin') {
      newHistory.push({ type: 'system', text: 'Navigating to LinkedIn profile: linkedin.com/in/balikis-titilope' })
    } else if (cmd === 'resume') {
      newHistory.push({ type: 'system', text: 'Opening System CV... Printing enabled.' })
      setTimeout(onShowResume, 1000)
    } else if (cmd === 'skills') {
      newHistory.push({ type: 'system', text: 'Core Stack: Python, SQL, React, Node.js, Scikit-Learn, Power BI.' })
    } else {
      newHistory.push({ type: 'system', text: `Command not recognized: ${cmd}. Type "help" for options.` })
    }

    setHistory(newHistory)
    setInput('')
  }

  return (
    <section id="contact" className="py-20">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-heading font-bold">Contact Console</h2>
          <p className="text-muted">Execute commands to connect with the system administrator.</p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#0F172A] rounded-2xl border border-slate-800 shadow-2xl overflow-hidden font-mono"
        >
          {/* Terminal Header */}
          <div className="bg-slate-900 px-6 py-3 flex items-center justify-between border-b border-slate-800">
             <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="ml-4 text-[10px] text-slate-500 uppercase font-bold tracking-widest">Secure Shell - balqees@intelligence</span>
             </div>
             <div className="flex items-center space-x-3 text-slate-500">
                <Wifi size={14} className="text-secondary" />
                <span className="text-[10px] uppercase font-bold tracking-widest">Active</span>
             </div>
          </div>

          {/* Terminal Body */}
          <div 
            ref={scrollRef}
            className="h-[400px] overflow-y-auto p-8 space-y-3 custom-scrollbar"
          >
            {history.map((line, i) => (
              <div 
                key={i} 
                className={line.type === 'user' ? 'text-blue-400' : 'text-slate-300'}
              >
                <p className="text-sm leading-relaxed">{line.text}</p>
              </div>
            ))}
          </div>

          {/* Terminal Input */}
          <form 
            onSubmit={handleCommand}
            className="bg-slate-900/50 px-8 py-4 flex items-center border-t border-slate-800"
          >
            <ChevronRight size={18} className="text-primary mr-2" />
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="bg-transparent border-none outline-none text-white font-mono text-sm flex-1 placeholder:text-slate-600"
              placeholder="Type your command..."
            />
            <button type="submit" className="text-slate-500 hover:text-primary transition-colors">
              <Send size={18} />
            </button>
          </form>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-8 pt-8">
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
                  className="text-sm font-bold text-muted hover:text-primary flex items-center space-x-2 transition-colors"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-border" />
                  <span>{link.name}</span>
                </button>
              ) : (
                <a 
                  key={link.name} 
                  href={link.url} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-bold text-muted hover:text-primary flex items-center space-x-2 transition-colors"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-border" />
                  <span>{link.name}</span>
                </a>
              )
            ))}
        </div>
      </div>
    </section>
  )
}
