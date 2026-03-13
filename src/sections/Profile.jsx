import React from 'react'
import { motion } from 'framer-motion'
import { ShieldCheck, Target, Zap, Microscope } from 'lucide-react'

const profileStats = [
  { label: 'Role', value: 'AI & Data Consultant' },
  { label: 'Specialization', value: 'Predictive Modeling & Full-Stack' },
  { label: 'Focus', value: 'Data Storytelling & Intelligence' },
  { label: 'Mission', value: 'Bridging Data Science and Software Architecture' },
]

export function Profile() {
  return (
    <section id="profile" className="space-y-12 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Bio Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-2 space-y-8"
        >
          <div className="space-y-4">
            <h2 className="text-3xl font-heading font-bold">System Profile</h2>
            <div className="h-1 w-20 bg-primary rounded-full" />
          </div>
          
          <p className="text-lg text-muted leading-relaxed">
            I am a software engineer with a deep passion for data. My journey started with building complex web applications, but I quickly realized that the real power lies in the data those applications generate. 
          </p>
          
          <p className="text-lg text-muted leading-relaxed">
            Today, I bridge the gap between <span className="text-primary font-semibold">Technical Architecture</span> and <span className="text-secondary font-semibold">Data Science</span>. I don't just build features; I build intelligent systems that learn, adapt, and provide measurable value to businesses through predictive analytics and automated insights.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
            {profileStats.map((stat, i) => (
              <div key={i} className="dashboard-card border-l-4 border-l-primary group">
                <p className="text-[10px] uppercase font-bold text-muted tracking-widest mb-1">{stat.label}</p>
                <p className="font-semibold text-foreground group-hover:text-primary transition-colors">{stat.value}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Core Values / Focus */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <div className="dashboard-card h-full flex flex-col justify-center space-y-8 p-10 bg-gradient-to-br from-white to-blue-50/30">
             <div className="space-y-4">
                <div className="flex items-center space-x-3">
                   <ShieldCheck className="text-primary" size={24} />
                   <h3 className="font-bold">Reliable Engineering</h3>
                </div>
                <p className="text-sm text-muted">Clean code, scalable architecture, and performance-first development.</p>
             </div>
             
             <div className="space-y-4">
                <div className="flex items-center space-x-3">
                   <Microscope className="text-secondary" size={24} />
                   <h3 className="font-bold">Data Exploration</h3>
                </div>
                <p className="text-sm text-muted">Deep dives into complex datasets to uncover hidden patterns and trends.</p>
             </div>

             <div className="space-y-4">
                <div className="flex items-center space-x-3">
                   <Zap className="text-orange-500" size={24} />
                   <h3 className="font-bold">AI Integration</h3>
                </div>
                <p className="text-sm text-muted">Implementing LLMs and predictive models into production environments.</p>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
