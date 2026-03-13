import React from 'react'
import { motion } from 'framer-motion'
import { Printer, ArrowLeft, Mail, Linkedin, Github, Globe } from 'lucide-react'

export function Resume({ onBack }) {
  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="min-h-screen bg-white text-slate-900 p-4 md:p-8 font-sans print:p-0">
      {/* Navigation / Actions (Hidden on print) */}
      <div className="max-w-4xl mx-auto mb-8 flex justify-between items-center print:hidden">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-500 hover:text-primary transition-colors font-bold uppercase tracking-widest text-xs"
        >
          <ArrowLeft size={16} />
          Back to Dashboard
        </button>
        <button 
          onClick={handlePrint}
          className="flex items-center gap-2 bg-primary text-white px-6 py-2.5 rounded-xl hover:bg-primary/90 transition-all font-bold uppercase tracking-widest text-xs shadow-lg shadow-primary/20"
        >
          <Printer size={16} />
          Print to PDF
        </button>
      </div>

      {/* Resume Content */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto bg-white border border-slate-100 shadow-2xl rounded-3xl p-8 md:p-12 print:shadow-none print:border-none print:p-0"
      >
        {/* Header */}
        <header className="border-b-2 border-slate-100 pb-8 mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h1 className="text-4xl font-heading font-black tracking-tight text-slate-900 mb-2">BALQEES</h1>
            <p className="text-lg font-bold text-primary uppercase tracking-widest">AI Full-Stack Developer & Data Analytics Consultant</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm font-medium text-slate-600">
            <a href="mailto:balqees.dev@intelligence.com" className="flex items-center gap-2 hover:text-primary transition-colors">
              <Mail size={14} className="text-primary" /> balqees.dev@intelligence.com
            </a>
            <a href="https://linkedin.com/in/balikis-titilope" className="flex items-center gap-2 hover:text-primary transition-colors">
              <Linkedin size={14} className="text-primary" /> linkedin.com/in/balikis-titilope
            </a>
            <a href="https://github.com/balikis-titilope" className="flex items-center gap-2 hover:text-primary transition-colors">
              <Github size={14} className="text-primary" /> github.com/balikis-titilope
            </a>
            <span className="flex items-center gap-2">
              <Globe size={14} className="text-primary" /> portfolio-v2.dev
            </span>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Column */}
          <div className="lg:col-span-2 space-y-10">
            {/* Profile */}
            <section className="space-y-4">
              <h2 className="text-xl font-heading font-black uppercase tracking-wider border-l-4 border-primary pl-4">Professional Profile</h2>
              <p className="text-slate-600 leading-relaxed">
                Strategic AI Full-Stack Developer & Data Analytics Consultant with expertise in bridging technical architecture and data science. Specialized in building intelligent web applications and extracting actionable insights through predictive modeling. Proven track record of delivering data-driven solutions that improve business efficiency and customer satisfaction.
              </p>
            </section>

            {/* Experience / Projects */}
            <section className="space-y-6">
              <h2 className="text-xl font-heading font-black uppercase tracking-wider border-l-4 border-primary pl-4">Key Innovation Projects</h2>
              
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-slate-900">Bearing - Career Development Platform</h3>
                    <span className="text-xs font-bold text-slate-400">2025</span>
                  </div>
                  <p className="text-sm text-slate-600 italic">Full-Stack Architect</p>
                  <ul className="list-disc list-outside ml-4 text-sm text-slate-600 space-y-1">
                    <li>Architected a comprehensive career hub using Next.js 16 and React 19, enabling 8+ dynamic Tech roadmaps.</li>
                    <li>Developed personalized skill assessment engines with real-time readiness scoring and progress tracking.</li>
                    <li>Integrated GitHub API for project-based learning synchronization and technical portfolio verification.</li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-slate-900">Customer Satisfaction Prediction Engine</h3>
                    <span className="text-xs font-bold text-slate-400">2025</span>
                  </div>
                  <p className="text-sm text-slate-600 italic">Lead Data Scientist</p>
                  <ul className="list-disc list-outside ml-4 text-sm text-slate-600 space-y-1">
                    <li>Developed a multi-variable regression model to identify key drivers of customer loyalty and service speed.</li>
                    <li>Processed and visualized complex survey datasets, resulting in a 12% boost in quarterly customer retention.</li>
                    <li>Enabled stakeholder decision-making through predictive modeling and sentiment analysis dashboards.</li>
                  </ul>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-slate-900">Fake News Detection System</h3>
                    <span className="text-xs font-bold text-slate-400">2025</span>
                  </div>
                  <p className="text-sm text-slate-600 italic">ML Engineer</p>
                  <ul className="list-disc list-outside ml-4 text-sm text-slate-600 space-y-1">
                    <li>Engineered an NLP-based classification system using TensorFlow to audit digital media content for linguistic markers.</li>
                    <li>Optimized detection algorithms to process 500+ articles/min with high confidence and minimal latency.</li>
                    <li>Implemented MLOps practices for model versioning and production environment monitoring.</li>
                  </ul>
                </div>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-10">
            {/* Skills */}
            <section className="space-y-6">
              <h2 className="text-xl font-heading font-black uppercase tracking-wider border-l-4 border-secondary pl-4">Technical Arsenal</h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Data & AI</h3>
                  <div className="flex flex-wrap gap-2">
                    {['Python', 'SQL', 'Pandas', 'Scikit-Learn', 'TensorFlow', 'Predictive Modeling', 'NLP'].map(skill => (
                      <span key={skill} className="px-2 py-1 bg-slate-50 text-slate-700 border border-slate-200 rounded text-xs font-bold">{skill}</span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Development</h3>
                  <div className="flex flex-wrap gap-2">
                    {['Next.js', 'React', 'TypeScript', 'Node.js', 'Prisma', 'Tailwind', 'Git', 'Vercel'].map(skill => (
                      <span key={skill} className="px-2 py-1 bg-slate-50 text-slate-700 border border-slate-200 rounded text-xs font-bold">{skill}</span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Analytics</h3>
                  <div className="flex flex-wrap gap-2">
                    {['Power BI', 'EDA', 'Data Storytelling', 'Statistical Analysis', 'ETL Pipes'].map(skill => (
                      <span key={skill} className="px-2 py-1 bg-slate-50 text-slate-700 border border-slate-200 rounded text-xs font-bold">{skill}</span>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Education / Certification */}
            <section className="space-y-4">
              <h2 className="text-xl font-heading font-black uppercase tracking-wider border-l-4 border-secondary pl-4">Focus Areas</h2>
              <div className="space-y-3">
                <div className="p-3 bg-secondary/5 border border-secondary/10 rounded-xl">
                  <h3 className="text-sm font-bold text-secondary uppercase tracking-widest">Business Intelligence</h3>
                  <p className="text-[11px] text-slate-500 font-medium">Transforming raw datasets into executive strategic advantages.</p>
                </div>
                <div className="p-3 bg-primary/5 border border-primary/10 rounded-xl">
                  <h3 className="text-sm font-bold text-primary uppercase tracking-widest">Intelligent Systems</h3>
                  <p className="text-[11px] text-slate-500 font-medium">Developing software that learns and adapts to user behavior.</p>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 pt-8 border-t-2 border-slate-100 text-center">
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">System generated Resume // v2.1.0 // ATS Optimized</p>
        </footer>
      </motion.div>
    </div>
  )
}
