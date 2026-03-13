import React, { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  ExternalLink, 
  Github, 
  ArrowRight,
  Database,
  Code2,
  FileText,
  Star,
  BrainCircuit,
  Search,
  Filter,
  ArrowUpDown,
  X
} from 'lucide-react'
import { DataStoryModal } from '../components/DataStoryModal'

const projects = [
  {
    id: 'customer-satisfaction',
    title: 'Customer Satisfaction Prediction',
    featured: true,
    problem: 'Businesses struggle to identify the latent factors driving customer loyalty and satisfaction.',
    solution: 'Built a predictive modeling engine using multi-variable regression and sentiment analysis.',
    impact: 'Identified key drivers of customer experience',
    results: 'Enabled stakeholders to prioritize service speed over pricing, increasing retention by 12%.',
    tools: ['Python', 'Scikit-Learn', 'Pandas', 'Power BI'],
    type: 'AI / ML',
    tagIcon: BrainCircuit,
    links: { github: 'https://github.com/balikis-titilope/customer-satisfaction-prediction', demo: 'https://github.com/balikis-titilope/customer-satisfaction-prediction', case: '#' },
    year: 2025,
    complexity: 9,
    details: {
      problem: 'Stakeholders were making decisions based on intuition rather than data, leading to misaligned priorities in customer service investments.',
      dataset: '100+ observations across 12 variables including product quality, service speed, price perception, and support interactions.',
      approach: [
        'Data cleaning and removal of outliers in the satisfaction survey results.',
        'Exploratory data analysis (EDA) to find correlations.',
        'Feature selection to isolate top predictors.',
        'Multiple linear regression model development.',
        'Model evaluation using R-squared and MSE metrics.'
      ],
      insights: [
        'Service speed and reliability were 3x more impactful than discounts.',
        'Support interaction quality showed the strongest correlation with long-term retention.',
        'Price perception had diminishing returns after a certain threshold.'
      ],
      impact: 'Strategic shift in CSR training priorities, resulting in a 12% boost in quarterly retention.'
    }
  },
  {
    id: 'superstore',
    title: 'Superstore Sales Optimizer',
    problem: 'Stakeholders lacked visibility into profit margins across departments and regions.',
    solution: 'Built a multi-page interactive dashboard with drill-down capabilities.',
    impact: 'Revealed discount strategy inefficiencies',
    results: 'Identified 15% margin leakage in the electronics department.',
    tools: ['Python', 'SQL', 'Power BI'],
    type: 'Data Analytics',
    tagIcon: Database,
    links: { github: 'https://github.com/balikis-titilope/Superstore_sales_analysis', demo: 'https://github.com/balikis-titilope/Superstore_sales_analysis' },
    year: 2024,
    complexity: 7,
  },
  {
    id: 'bearing',
    title: 'Bearing - Career Development Platform',
    problem: 'Students and junior professionals struggle to discover ideal career paths and bridge skill gaps.',
    solution: 'A comprehensive career development platform with path discovery, skill assessments, and roadmaps.',
    impact: 'Real-time readiness scoring and milestone tracking for career growth.',
    results: 'Enabled users to navigate 8+ tech career paths with gamified progression.',
    tools: ['Next.js 16', 'React 19', 'TypeScript', 'Prisma', 'NextAuth.js'],
    type: 'Full Stack',
    tagIcon: Code2,
    links: { github: 'https://github.com/balikis-titilope/Bearing', demo: 'https://github.com/balikis-titilope/Bearing' },
    year: 2025,
    complexity: 9,
    details: {
      problem: 'The transition from student to professional is often disjointed, with no clear way to map current skills against industry requirements.',
      dataset: '8+ pre-defined tech career paths with detailed industry-standard roadmaps and milestone data.',
      approach: [
        'Built a discovery engine utilizing Next.js 16 App Router for dynamic path rendering.',
        'Implemented personalized skill assessments using standardized evaluation metrics.',
        'Integrated GitHub for project-based learning synchronization.',
        'Developed a gamified progression system (Junior to Senior) using real-time readiness scoring.'
      ],
      insights: [
        'Structured roadmaps reduce "tutorial hell" by 40% for beginner developers.',
        'Social validation (GitHub integration) significantly increases motivation to complete projects.',
        'Gamification elements improve daily active engagement on the platform.'
      ],
      impact: 'Successfully guided junior professionals through tailored career roadmaps with verified project completions.'
    }
  },
  {
    id: 'diabetes',
    title: 'Diabetes Risk Predictor',
    problem: 'Early detection of metabolic risks is critical but often delayed in checkups.',
    solution: 'Predictive health model utilizing biometric data and patient history.',
    impact: '82% accuracy in early-stage risk classification',
    results: 'Achieved 82% accuracy in early-stage risk classification.',
    tools: ['Python', 'Scikit-Learn', 'MLOps'],
    type: 'AI / ML',
    tagIcon: BrainCircuit,
    links: { github: 'https://github.com/balikis-titilope/diabetes-prediction', demo: 'https://github.com/balikis-titilope/diabetes-prediction' },
    year: 2024,
    complexity: 8,
  },
  {
    id: 'fakenews',
    title: 'Fake News Detective',
    problem: 'Misinformation in digital media scaling faster than human verification.',
    solution: 'NLP-based classification engine to detect linguistic markers of fake reporting.',
    impact: 'Processed 500+ articles/min with high confidence',
    results: 'Processed 500+ articles/min with high classification confidence.',
    tools: ['Python', 'NLP', 'TensorFlow'],
    type: 'AI / ML',
    tagIcon: Star,
    links: { github: 'https://github.com/balikis-titilope/Fake_News_Prediction', demo: 'https://github.com/balikis-titilope/Fake_News_Prediction' },
    year: 2025,
    complexity: 9,
  }
]

const categories = ['All', 'Data Analytics', 'AI / ML', 'Full Stack', 'Engineering']
const sortOptions = ['Latest', 'Impact', 'Complexity']

export function ProjectLab({ onShowResume }) {
  const [selectedProject, setSelectedProject] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [activeSort, setActiveSort] = useState('Latest')

  const filteredAndSortedProjects = useMemo(() => {
    let result = projects

    // Filter by Category
    if (activeCategory !== 'All') {
      result = result.filter(p => p.type === activeCategory)
    }

    // Filter by Search
    if (searchQuery) {
      const lowerQuery = searchQuery.toLowerCase()
      result = result.filter(p => 
        p.title.toLowerCase().includes(lowerQuery) || 
        p.tools.some(t => t.toLowerCase().includes(lowerQuery)) ||
        p.impact.toLowerCase().includes(lowerQuery)
      )
    }

    // Sort
    result = [...result].sort((a, b) => {
      if (activeSort === 'Latest') return b.year - a.year
      if (activeSort === 'Complexity') return b.complexity - a.complexity
      if (activeSort === 'Impact') {
         // Rough proxy: featured stuff highest, then just alphabetical or custom mapping
         if (a.featured && !b.featured) return -1
         if (!a.featured && b.featured) return 1
         return 0
      }
      return 0
    })

    return result
  }, [searchQuery, activeCategory, activeSort])

  const stats = [
    { label: 'Projects Built', value: projects.length },
    { label: 'Data Projects', value: projects.filter(p => p.type === 'Data Analytics').length },
    { label: 'AI Models', value: projects.filter(p => p.type === 'AI / ML').length },
  ]

  return (
    <section id="projects" className="space-y-8 py-12">
      <DataStoryModal 
        isOpen={!!selectedProject} 
        onClose={() => setSelectedProject(null)} 
        project={selectedProject} 
      />

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-secondary/10 border border-secondary/20">
             <span className="text-[10px] font-bold text-secondary uppercase tracking-widest">Interactive Component</span>
          </div>
          <h2 className="text-3xl font-heading font-bold">Project Explorer</h2>
          <div className="h-1 w-20 bg-primary rounded-full" />
        </div>
        
        <div className="flex flex-col md:flex-row items-center gap-4">
          <button 
            onClick={onShowResume}
            className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-xl hover:bg-slate-800 transition-all font-bold uppercase tracking-widest text-[10px] border border-slate-700 shadow-xl"
          >
            <FileText size={14} />
            View Full ATS CV
          </button>
          
          {/* Top Stats Bar */}
          <div className="flex items-center gap-4 bg-white p-3 rounded-2xl border border-border shadow-sm">
             {stats.map((stat, i) => (
                <div key={stat.label} className="flex flex-col items-center px-4 border-r last:border-r-0 border-border">
                   <span className="text-xl font-black text-primary">{stat.value}</span>
                   <span className="text-[9px] uppercase font-bold text-muted tracking-widest">{stat.label}</span>
                </div>
             ))}
          </div>
        </div>
      </div>

      {/* Explorer Controls */}
      <div className="bg-white rounded-2xl border border-border shadow-sm p-4 space-y-4">
         <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={18} />
            <input 
               type="text" 
               placeholder="Search projects by name, tool, or impact..." 
               value={searchQuery}
               onChange={(e) => setSearchQuery(e.target.value)}
               className="w-full bg-slate-50 border border-border rounded-xl py-3 pl-12 pr-10 outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all font-medium text-sm"
            />
            {searchQuery && (
               <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
               >
                  <X size={16} />
               </button>
            )}
         </div>

         <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-t border-border pt-4">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
               <Filter size={14} className="text-muted mr-2 shrink-0" />
               {categories.map(cat => (
                  <button
                     key={cat}
                     onClick={() => setActiveCategory(cat)}
                     className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                        activeCategory === cat 
                        ? 'bg-slate-800 text-white' 
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                     }`}
                  >
                     {cat}
                  </button>
               ))}
            </div>
            
            <div className="flex items-center gap-2 shrink-0">
               <ArrowUpDown size={14} className="text-muted mr-2" />
               {sortOptions.map(sort => (
                  <button
                     key={sort}
                     onClick={() => setActiveSort(sort)}
                     className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                        activeSort === sort 
                        ? 'bg-primary/10 text-primary border border-primary/20' 
                        : 'bg-transparent text-slate-500 hover:text-slate-800'
                     }`}
                  >
                     {sort}
                  </button>
               ))}
            </div>
         </div>
      </div>

      {/* Project Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-[400px]">
         <AnimatePresence mode="popLayout">
            {filteredAndSortedProjects.length > 0 ? (
               filteredAndSortedProjects.map((project, i) => (
               <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="dashboard-card group relative overflow-hidden flex flex-col hover:border-primary/30 hover:shadow-xl transition-all h-full"
               >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  
                  <div className="flex items-start justify-between mb-4">
                     <div className="flex items-center space-x-2 bg-slate-100 px-3 py-1 rounded-full border border-border">
                        <project.tagIcon size={12} className="text-primary" />
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-700">{project.type}</span>
                     </div>
                     <div className="flex items-center space-x-3 z-10">
                        <a href={project.links.github} className="p-2 rounded-lg bg-slate-50 border border-border text-muted hover:text-primary hover:border-primary/30 transition-all">
                           <Github size={16} />
                        </a>
                        <a href={project.links.demo} className="p-2 rounded-lg bg-slate-50 border border-border text-muted hover:text-primary hover:border-primary/30 transition-all">
                           <ExternalLink size={16} />
                        </a>
                     </div>
                  </div>

                  <div className="space-y-3 flex-1">
                     <h3 className="font-heading font-bold text-xl group-hover:text-primary transition-colors">
                        {project.title}
                     </h3>
                     <p className="text-[13px] text-slate-600 line-clamp-2">
                        {project.problem}
                     </p>
                     
                     <div className="bg-slate-50 rounded-xl p-3 border border-border mt-4">
                        <div className="flex items-center gap-2 mb-1">
                           <RocketIcon className="text-secondary" />
                           <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Business Impact</span>
                        </div>
                        <p className="text-xs font-semibold text-secondary">{project.impact}</p>
                     </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-border flex flex-wrap gap-2">
                     {project.tools.map(tool => (
                        <span key={tool} className="text-[10px] font-bold bg-white shadow-sm text-slate-600 border border-border px-2 py-1 rounded-md">
                           {tool}
                        </span>
                     ))}
                  </div>

                  {project.details && (
                     <button 
                        onClick={() => setSelectedProject(project)}
                        className="absolute inset-0 z-0 text-transparent bg-transparent border-none cursor-pointer"
                        aria-label="View case study"
                     />
                  )}
               </motion.div>
               ))
            ) : (
               <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  className="col-span-full flex flex-col items-center justify-center p-12 bg-slate-50 border border-dashed border-border rounded-2xl"
               >
                  <Search className="text-slate-300 mb-4" size={48} />
                  <p className="text-slate-500 font-medium">No projects found matching your criteria.</p>
                  <button 
                     onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
                     className="mt-4 text-primary text-sm font-bold uppercase tracking-widest hover:underline"
                  >
                     Clear Filters
                  </button>
               </motion.div>
            )}
         </AnimatePresence>
      </div>
    </section>
  )
}

function RocketIcon({ className }) {
   return (
      <svg className={className} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
         <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/>
         <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>
         <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5-4 5-4l.5 1.5"/>
         <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 4-5 4-5l-1.5-.5"/>
      </svg>
   )
}
