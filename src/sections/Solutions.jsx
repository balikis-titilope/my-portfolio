import React from 'react'
import { motion } from 'framer-motion'
import { 
  BarChart3, 
  Layers, 
  Lightbulb, 
  TrendingUp, 
  Cpu, 
  Globe, 
  Cog, 
  LayoutDashboard 
} from 'lucide-react'

const serviceCategories = [
  {
    title: 'Data Analytics Consulting',
    icon: BarChart3,
    color: 'text-secondary',
    bg: 'bg-secondary/10',
    services: [
      { name: 'Business Data Analysis', description: 'Transforming raw messy data into clear business narratives.', icon: TrendingUp },
      { name: 'Dashboard Creation', description: 'Real-time interactive visualizations using Power BI and Recharts.', icon: LayoutDashboard },
      { name: 'Predictive Modeling', description: 'Forecasting future trends to inform proactive decision making.', icon: Lightbulb },
      { name: 'Customer Insights', description: 'Segmenting users to understand behavior and lifetime value.', icon: Globe },
    ]
  },
  {
    title: 'AI Full Stack Development',
    icon: Layers,
    color: 'text-primary',
    bg: 'bg-primary/10',
    services: [
      { name: 'AI-Powered Applications', description: 'Integrating LLMs and intelligent agents into web products.', icon: BrainCircuit },
      { name: 'Analytics Platforms', description: 'Bespoke internal tools for data-focused organizations.', icon: Cpu },
      { name: 'Automation Tools', description: 'Streamlining workflows through intelligent task automation.', icon: Cog },
      { name: 'Data Dashboards', description: 'Fast, responsive, and data-dense user interfaces.', icon: BarChart3 },
    ]
  }
]

import { BrainCircuit } from 'lucide-react'

export function Solutions() {
  return (
    <section id="solutions" className="space-y-12 py-12">
      <div className="space-y-4 text-center max-w-2xl mx-auto">
        <h2 className="text-3xl font-heading font-bold">Strategic Solutions</h2>
        <p className="text-muted leading-relaxed">
          I provide high-impact consulting and development services designed to help businesses leverage data and AI for growth.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {serviceCategories.map((category, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="dashboard-card border-t-4 border-t-foreground/5"
          >
            <div className="flex items-center space-x-4 mb-8">
              <div className={`p-3 rounded-2xl ${category.bg}`}>
                <category.icon className={category.color} size={28} />
              </div>
              <h3 className="text-2xl font-bold font-heading">{category.title}</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {category.services.map((service, sIdx) => (
                <div key={sIdx} className="space-y-3 group cursor-default">
                  <div className="flex items-center space-x-3">
                     <div className="p-1.5 rounded-lg bg-background group-hover:bg-primary/5 transition-colors">
                        <service.icon size={16} className="text-muted group-hover:text-primary transition-colors" />
                     </div>
                     <h4 className="font-bold text-foreground group-hover:text-primary transition-colors">{service.name}</h4>
                  </div>
                  <p className="text-sm text-muted leading-relaxed pl-8 group-hover:text-foreground/80 transition-colors">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
