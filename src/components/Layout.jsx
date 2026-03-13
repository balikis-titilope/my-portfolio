import React, { useState } from 'react'
import { 
  LayoutDashboard, 
  User, 
  Code2, 
  Briefcase, 
  FolderLock, 
  LineChart, 
  BookOpen, 
  Terminal,
  Menu,
  X
} from 'lucide-react'
import { cn } from '../utils/cn'
import { CommandPalette } from './CommandPalette'

const navItems = [
  { name: 'Dashboard', icon: LayoutDashboard, id: 'hero' },
  { name: 'Profile', icon: User, id: 'profile' },
  { name: 'Skills', icon: Code2, id: 'skills' },
  { name: 'Solutions', icon: Briefcase, id: 'solutions' },
  { name: 'Project Lab', icon: FolderLock, id: 'projects' },
  { name: 'Data Story', icon: BookOpen, id: 'story' },
  { name: 'Analytics Lab', icon: LineChart, id: 'analytics' },
  { name: 'Engineering', icon: Code2, id: 'engineering' },
  { name: 'Insights', icon: BookOpen, id: 'insights' },
  { name: 'Contact', icon: Terminal, id: 'contact' },
]

export function Layout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [activeTab, setActiveTab] = useState('hero')

  const handleTabSelect = (id) => {
    setActiveTab(id)
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleScroll = (e) => {
    const mainElement = e.currentTarget;
    if (!mainElement) return;

    const isAtBottom = Math.abs(mainElement.scrollHeight - mainElement.scrollTop - mainElement.clientHeight) < 10;
    if (isAtBottom) {
       if (activeTab !== navItems[navItems.length - 1].id) {
         setActiveTab(navItems[navItems.length - 1].id);
       }
       return;
    }

    let currentActive = activeTab;

    navItems.forEach(item => {
      const section = document.getElementById(item.id);
      if (section) {
        const rect = section.getBoundingClientRect();
        // A section is active if it crosses the 300px line down from the top viewport
        if (rect.top <= 300 && rect.bottom >= 300) {
          currentActive = item.id;
        }
      }
    });

    if (currentActive !== activeTab) {
      setActiveTab(currentActive);
    }
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden font-body">
      <CommandPalette activeTab={activeTab} onSelect={handleTabSelect} />
      {/* Sidebar */}
      <aside 
        className={cn(
          "bg-white border-r border-border transition-all duration-300 flex flex-col",
          isSidebarOpen ? "w-64" : "w-20"
        )}
      >
        <div className="p-6 flex items-center justify-between">
          {isSidebarOpen && (
            <div className="flex flex-col">
              <span className="font-heading font-bold text-xl text-primary tracking-tight">Balqees</span>
              <span className="text-[10px] uppercase tracking-widest text-muted font-medium">Intelligence Hub</span>
            </div>
          )}
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 hover:bg-background rounded-lg transition-colors"
          >
            {isSidebarOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleTabSelect(item.id)}
              className={cn(
                "w-full flex items-center p-3 rounded-xl transition-all group",
                activeTab === item.id 
                  ? "bg-primary/10 text-primary shadow-sm" 
                  : "text-muted hover:bg-background hover:text-foreground"
              )}
            >
              <item.icon className={cn(
                "shrink-0 transition-transform group-hover:scale-110",
                isSidebarOpen ? "mr-3" : "mx-auto"
              )} size={20} />
              {isSidebarOpen && <span className="font-medium text-sm">{item.name}</span>}
              {activeTab === item.id && isSidebarOpen && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary" />
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-border">
          <div className={cn(
            "bg-background rounded-xl p-3 flex items-center",
            isSidebarOpen ? "justify-start" : "justify-center"
          )}>
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xs ring-2 ring-white">
              B
            </div>
            {isSidebarOpen && (
              <div className="ml-3 overflow-hidden">
                <p className="text-sm font-semibold truncate">Balikis Titilope</p>
                <p className="text-[10px] text-muted truncate">AI & Data Specialist</p>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main 
        className="flex-1 overflow-y-auto scroll-smooth"
        onScroll={handleScroll}
      >
        <header className="h-16 border-b border-border bg-white/50 backdrop-blur-md sticky top-0 z-10 flex items-center px-8 justify-between">
          <h1 className="font-heading font-semibold text-lg capitalize">
            {navItems.find(i => i.id === activeTab)?.name}
          </h1>
          <div className="flex items-center space-x-4">
             <div className="flex items-center space-x-1.5 bg-secondary/10 px-3 py-1 rounded-full">
                <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                <span className="text-[11px] font-bold text-secondary uppercase tracking-wider">System Online</span>
             </div>
          </div>
        </header>
        <div className="p-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  )
}
