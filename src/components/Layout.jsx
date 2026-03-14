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
    <div className="flex h-screen bg-background overflow-hidden font-body relative">
      <CommandPalette activeTab={activeTab} onSelect={handleTabSelect} />
      
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/30 z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
      
      {/* Mobile Sidebar Drawer */}
      <aside 
        className={cn(
          "bg-white border-r border-border transition-all duration-300 flex flex-col fixed z-50 h-full w-64 top-0 left-0",
          isSidebarOpen ? "translate-x-0" : "-translate-x-full",
          "md:hidden"
        )}
      >
        <div className="p-6 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="font-heading font-bold text-xl text-primary tracking-tight">Balqees</span>
            <span className="text-[10px] uppercase tracking-widest text-muted font-medium">Intelligence Hub</span>
          </div>
          <button 
            onClick={() => setIsSidebarOpen(false)}
            className="p-2 hover:bg-background rounded-lg transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => { handleTabSelect(item.id); setIsSidebarOpen(false); }}
              className={cn(
                "w-full flex items-center p-3 rounded-xl transition-all group",
                activeTab === item.id 
                  ? "bg-primary/10 text-primary shadow-sm" 
                  : "text-muted hover:bg-background hover:text-foreground"
              )}
            >
              <item.icon className="shrink-0 mr-3" size={20} />
              <span className="font-medium text-sm">{item.name}</span>
              {activeTab === item.id && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary" />
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-border">
          <div className="bg-background rounded-xl p-3 flex items-center justify-start">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xs ring-2 ring-white">
              B
            </div>
            <div className="ml-3 overflow-hidden">
              <p className="text-sm font-semibold truncate">Balikis Titilope</p>
              <p className="text-[10px] text-muted truncate">AI & Data Specialist</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Desktop Sidebar */}
      <aside 
        className={cn(
          "bg-white border-r border-border transition-all duration-300 flex-col hidden md:flex",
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
        className="flex-1 min-w-0 overflow-y-auto overflow-x-hidden scroll-smooth"
        onScroll={handleScroll}
      >
        <header className="h-16 border-b border-border bg-white/50 backdrop-blur-md sticky top-0 z-10 flex items-center px-4 md:px-8 justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-background rounded-lg transition-colors md:hidden"
            >
              <Menu size={20} />
            </button>
            <h1 className="font-heading font-semibold text-lg capitalize">
              {navItems.find(i => i.id === activeTab)?.name}
            </h1>
          </div>
          <div className="flex items-center space-x-1.5 bg-secondary/10 px-3 py-1 rounded-full">
             <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
             <span className="text-[11px] font-bold text-secondary uppercase tracking-wider">System Online</span>
          </div>
        </header>
        <div className={cn(
          "min-h-screen transition-all w-full",
          isSidebarOpen ? "p-4 md:p-6 lg:p-8" : "p-4 md:p-8 lg:p-12 max-w-[1600px] mx-auto"
        )}>
          {children}
          
          <footer className="mt-20 pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6 pb-12 px-4 md:px-0">
            <div className="flex flex-col items-center md:items-start gap-2">
              <span className="font-heading font-bold text-lg text-slate-900 tracking-tight">Balqees</span>
              <p className="text-xs text-slate-400 font-medium italic">
                Built with curiosity, caffeine, and data.
              </p>
            </div>
            
            <div className="flex flex-col items-center md:items-end gap-3">
              <div className="flex items-center gap-6">
                 {['Dashboard', 'Skills', 'Projects'].map(item => (
                   <button 
                     key={item} 
                     onClick={() => handleTabSelect(item.toLowerCase().replace(' ', ''))}
                     className="text-[10px] uppercase font-black tracking-widest text-slate-400 hover:text-primary transition-all"
                   >
                     {item}
                   </button>
                 ))}
              </div>
              <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">
                © 2026 Balqees • Intelligence System v2.4.0
              </p>
            </div>
          </footer>
        </div>
      </main>
    </div>
  )
}
