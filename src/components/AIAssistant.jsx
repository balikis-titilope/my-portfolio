import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageSquare, X, Send, Bot, Sparkles, ChevronRight, HelpCircle } from 'lucide-react'

const predefinedQA = [
  { q: "What projects has Balqees built?", a: "Balqees has built over 12 intelligent products, including the 'Customer Satisfaction Prediction' engine and 'Superstore Sales Optimizer'." },
  { q: "What technologies does she use?", a: "Her core stack includes React, Python, Scikit-Learn, SQL, and Power BI for data analytics." },
  { q: "How can I contact her?", a: "You can use the 'Contact Console' below or connect via LinkedIn and GitHub in the footer." },
  { q: "Is she available for hire?", a: "Yes! She is looking for full-stack developer or data analyst roles at innovative startups." }
]

export function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { type: 'bot', text: "Hi! I'm the Hub Assistant. How can I help you today?" }
  ])

  const handleAsk = (q, a) => {
    setMessages(prev => [
      ...prev, 
      { type: 'user', text: q },
      { type: 'bot', text: a }
    ])
  }

  return (
    <>
      {/* Orb */}
      <motion.button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 md:bottom-8 md:right-8 w-16 h-16 rounded-full bg-primary shadow-2xl z-40 flex items-center justify-center group"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <div className="absolute inset-0 rounded-full bg-primary animate-ping opacity-20" />
        <Bot className="text-white relative z-10" size={28} />
        <motion.div 
          className="absolute -top-12 -left-32 bg-white px-4 py-2 rounded-xl shadow-lg border border-border opacity-0 group-hover:opacity-100 transition-opacity"
        >
           <p className="text-xs font-bold text-primary whitespace-nowrap">Ask me anything! ✨</p>
        </motion.div>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            className="fixed bottom-24 left-4 right-4 md:bottom-28 md:left-auto md:right-8 md:w-80 max-h-[500px] h-[75vh] md:h-auto bg-white rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] border border-border z-50 overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="bg-primary p-6 text-white flex items-center justify-between">
              <div className="flex items-center space-x-3">
                 <div className="p-2 bg-white/20 rounded-xl">
                    <Sparkles size={18} />
                 </div>
                 <div>
                    <h3 className="text-sm font-bold">Hub Assistant</h3>
                    <p className="text-[11px] text-white/70">AI-Powered Portfolio Guide</p>
                 </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1.5 hover:bg-white/10 rounded-full"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar bg-slate-50/50">
              {messages.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: m.type === 'bot' ? -10 : 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`flex ${m.type === 'bot' ? 'justify-start' : 'justify-end'}`}
                >
                  <div className={`max-w-[85%] p-3 rounded-2xl text-xs leading-relaxed ${
                    m.type === 'bot' 
                      ? 'bg-white text-slate-700 border border-slate-200' 
                      : 'bg-primary text-white rounded-br-none'
                  }`}>
                    {m.text}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Quick Questions */}
            <div className="p-4 bg-white border-t border-border space-y-2">
               <p className="text-xs font-bold text-muted uppercase tracking-widest px-2 mb-3">Popular Questions</p>
               <div className="flex flex-wrap gap-2">
                  {predefinedQA.map((qa, i) => (
                    <button
                      key={i}
                      onClick={() => handleAsk(qa.q, qa.a)}
                      className="text-[10px] bg-slate-100 hover:bg-primary/10 hover:text-primary transition-colors px-3 py-1.5 rounded-full text-slate-600 font-medium border border-slate-200"
                    >
                      {qa.q}
                    </button>
                  ))}
               </div>
            </div>
            
            <div className="p-4 bg-slate-50/50 flex items-center">
               <div className="flex-1 text-[11px] text-muted text-center font-medium">
                  Portfolio Assistant v1.0 • Built with Framer Motion
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
