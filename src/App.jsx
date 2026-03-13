import { useState } from 'react'
import { Layout } from './components/Layout'
import { Hero } from './sections/Hero'
import { Profile } from './sections/Profile'
import { Skills } from './sections/Skills'
import { Solutions } from './sections/Solutions'
import { ProjectLab } from './sections/ProjectLab'
import { DataStoryTimeline } from './sections/DataStoryTimeline'
import { AnalyticsLab } from './sections/AnalyticsLab'
import { Engineering } from './sections/Engineering'
import { Insights } from './sections/Insights'
import { Contact } from './sections/Contact'
import { AIAssistant } from './components/AIAssistant'
import { ArticlePage } from './components/ArticlePage'
import { Resume } from './components/Resume'

function App() {
  const [activeArticle, setActiveArticle] = useState(null)
  const [showResume, setShowResume] = useState(false)

  if (showResume) {
    return <Resume onBack={() => setShowResume(false)} />
  }

  return (
    <div className="min-h-screen">
      <Layout onShowResume={() => setShowResume(true)}>
        {activeArticle ? (
          <ArticlePage article={activeArticle} onBack={() => setActiveArticle(null)} />
        ) : (
          <div className="space-y-24">
            <Hero />
            <Profile />
            <Skills />
            <Solutions />
            <ProjectLab onShowResume={() => setShowResume(true)} />
            <DataStoryTimeline />
            <AnalyticsLab />
            <Engineering />
            <Insights onReadArticle={setActiveArticle} />
            <Contact onShowResume={() => setShowResume(true)} />
          </div>
        )}
        <AIAssistant />
      </Layout>
    </div>
  )
}

export default App
