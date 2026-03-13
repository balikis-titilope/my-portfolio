import React from 'react'
import { motion } from 'framer-motion'
import { 
  AlertTriangle,
  BarChart, 
  Microscope,
  Lightbulb,
  Rocket,
  ArrowRight
} from 'lucide-react'

const stories = [
  {
    id: 1,
    title: 'Customer Satisfaction Prediction',
    steps: [
      { type: 'Problem', icon: AlertTriangle, color: 'text-amber-500', bg: 'bg-amber-100', content: 'Companies struggle to identify what drives customer satisfaction.' },
      { type: 'Data', icon: BarChart, color: 'text-blue-500', bg: 'bg-blue-100', content: '100 observations across 12 customer experience variables.' },
      { type: 'Analysis', icon: Microscope, color: 'text-purple-500', bg: 'bg-purple-100', content: 'Exploratory data analysis, correlation testing, multiple linear regression.' },
      { type: 'Insight', icon: Lightbulb, color: 'text-yellow-500', bg: 'bg-yellow-100', content: 'Service responsiveness and product quality had the highest influence on satisfaction.' },
      { type: 'Impact', icon: Rocket, color: 'text-green-500', bg: 'bg-green-100', content: 'Businesses could improve retention by prioritizing support efficiency.' },
    ]
  },
  {
    id: 2,
    title: 'Superstore Sales Optimization',
    steps: [
      { type: 'Problem', icon: AlertTriangle, color: 'text-amber-500', bg: 'bg-amber-100', content: 'Retail businesses need to understand what drives profitability.' },
      { type: 'Data', icon: BarChart, color: 'text-blue-500', bg: 'bg-blue-100', content: 'Superstore dataset including sales, discount levels, region, category.' },
      { type: 'Analysis', icon: Microscope, color: 'text-purple-500', bg: 'bg-purple-100', content: 'Trend analysis, profit segmentation, discount impact evaluation.' },
      { type: 'Insight', icon: Lightbulb, color: 'text-yellow-500', bg: 'bg-yellow-100', content: 'Excessive discounting reduced profit margins in several product categories.' },
      { type: 'Impact', icon: Rocket, color: 'text-green-500', bg: 'bg-green-100', content: 'Suggested optimizing discount strategy for higher profitability.' },
    ]
  },
  {
    id: 3,
    title: 'Fake News Detection Model',
    steps: [
      { type: 'Problem', icon: AlertTriangle, color: 'text-amber-500', bg: 'bg-amber-100', content: 'Online platforms struggle with misinformation.' },
      { type: 'Data', icon: BarChart, color: 'text-blue-500', bg: 'bg-blue-100', content: 'Thousands of news articles labeled as real or fake.' },
      { type: 'Analysis', icon: Microscope, color: 'text-purple-500', bg: 'bg-purple-100', content: 'Text preprocessing, feature extraction, classification models.' },
      { type: 'Insight', icon: Lightbulb, color: 'text-yellow-500', bg: 'bg-yellow-100', content: 'Certain linguistic patterns strongly correlate with misinformation.' },
      { type: 'Impact', icon: Rocket, color: 'text-green-500', bg: 'bg-green-100', content: 'Model capable of automatically flagging suspicious content.' },
    ]
  }
]

export function DataStoryTimeline() {
  return (
    <section id="story" className="space-y-12 py-12">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div className="space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20">
             <span className="text-[10px] font-bold text-primary uppercase tracking-widest">My Data Thinking Process</span>
          </div>
          <h2 className="text-3xl font-heading font-bold">Data Story Timeline</h2>
          <div className="h-1 w-20 bg-primary rounded-full" />
        </div>
        <p className="max-w-md text-sm text-muted">
          How I turn raw data into decisions. Journey from problem identification to strategic business impact.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {stories.map((story, i) => (
          <motion.div
            key={story.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="dashboard-card group relative"
          >
            <h3 className="font-heading font-bold text-xl mb-6 pr-8">{story.title}</h3>
            
            <div className="relative border-l-2 border-slate-100 ml-4 space-y-8 pb-4">
               {story.steps.map((step, idx) => (
                 <div key={idx} className="relative pl-8 group/step">
                    <div className={`absolute -left-[17px] top-1 w-8 h-8 rounded-full flex items-center justify-center border-4 border-white ${step.bg}`}>
                       <step.icon size={12} className={step.color} />
                    </div>
                    <div>
                       <h4 className="text-[10px] uppercase font-bold text-muted tracking-widest mb-1 group-hover/step:text-primary transition-colors">{step.type}</h4>
                       <p className={`text-sm ${step.type === 'Impact' ? 'font-bold text-foreground' : 'text-slate-600'}`}>
                         {step.content}
                       </p>
                    </div>
                 </div>
               ))}
            </div>

            <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-10 transition-opacity">
               <ArrowRight size={80} />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
