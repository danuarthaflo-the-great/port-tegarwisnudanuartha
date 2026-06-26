import React, { useState, useEffect } from 'react';
import { useContent } from '../context/ContentContext';
import { 
  User, 
  Settings, 
  Layers, 
  Briefcase, 
  Mail, 
  FileText, 
  X, 
  RotateCcw, 
  Plus, 
  Trash2, 
  Check, 
  Sparkles,
  Play,
  Lock,
  LogOut
} from 'lucide-react';

const AdminPanel = ({ onClose, onLogout }) => {
  const { content, updateContent, updateWholeContent, resetContent } = useContent();
  const [activeTab, setActiveTab] = useState('hero');
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [saveStatus, setSaveStatus] = useState('saved'); // 'saved', 'saving'

  // Trigger brief saving animation on content change
  useEffect(() => {
    setSaveStatus('saving');
    const timer = setTimeout(() => {
      setSaveStatus('saved');
    }, 400);
    return () => clearTimeout(timer);
  }, [content]);

  const tabs = [
    { id: 'hero', name: 'Hero', icon: Sparkles },
    { id: 'about', name: 'About', icon: User },
    { id: 'projects', name: 'Projects', icon: Layers },
    { id: 'experience', name: 'Experience', icon: Briefcase },
    { id: 'skills', name: 'Skills & Tech', icon: FileText },
    { id: 'contact', name: 'Contact', icon: Mail },
    { id: 'footer', name: 'Footer', icon: Settings },
    { id: 'security', name: 'Keamanan', icon: Lock },
  ];

  // Helper to handle simple text/textarea changes
  const handleChange = (section, field, value) => {
    updateContent(section, { [field]: value });
  };

  // Helper to handle nested stats array changes
  const handleStatChange = (idx, field, value) => {
    const updatedStats = [...content.hero.stats];
    updatedStats[idx] = { ...updatedStats[idx], [field]: value };
    updateContent('hero', { stats: updatedStats });
  };

  // Projects list management
  const handleProjectChange = (idx, field, value) => {
    const updatedProjects = [...content.projects.list];
    
    if (field === 'stack') {
      updatedProjects[idx] = { 
        ...updatedProjects[idx], 
        stack: value.split(',').map(s => s.trim()).filter(Boolean) 
      };
    } else if (field === 'featured') {
      updatedProjects[idx] = { ...updatedProjects[idx], featured: value };
    } else {
      updatedProjects[idx] = { ...updatedProjects[idx], [field]: value };
    }
    
    updateContent('projects', { list: updatedProjects });
  };

  const addProject = () => {
    const nextId = content.projects.list.length > 0 
      ? Math.max(...content.projects.list.map(p => p.id)) + 1 
      : 1;
    
    const newProject = {
      id: nextId,
      title: 'Project Baru',
      description: 'Deskripsi project baru...',
      stack: ['React', 'Tailwind CSS'],
      github: 'https://github.com/tegarwisnu',
      demo: 'https://github.com/tegarwisnu',
      featured: false
    };

    updateContent('projects', { list: [...content.projects.list, newProject] });
  };

  const removeProject = (idx) => {
    const updatedProjects = content.projects.list.filter((_, i) => i !== idx);
    updateContent('projects', { list: updatedProjects });
  };

  // Experience list management
  const handleExperienceChange = (idx, field, value) => {
    const updatedExp = [...content.experience.list];
    
    if (field === 'highlights') {
      updatedExp[idx] = { 
        ...updatedExp[idx], 
        highlights: value.split(',').map(h => h.trim()).filter(Boolean) 
      };
    } else {
      updatedExp[idx] = { ...updatedExp[idx], [field]: value };
    }

    updateContent('experience', { list: updatedExp });
  };

  const addExperience = () => {
    const nextId = content.experience.list.length > 0 
      ? Math.max(...content.experience.list.map(e => e.id)) + 1 
      : 1;

    const newExp = {
      id: nextId,
      year: '2024 – Sekarang',
      role: 'Role Baru',
      company: 'Nama Perusahaan',
      description: 'Deskripsi pekerjaan...',
      highlights: ['Highlight 1', 'Highlight 2']
    };

    updateContent('experience', { list: [...content.experience.list, newExp] });
  };

  const removeExperience = (idx) => {
    const updatedExp = content.experience.list.filter((_, i) => i !== idx);
    updateContent('experience', { list: updatedExp });
  };

  const handleReset = () => {
    resetContent();
    setShowResetConfirm(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-cream flex flex-col md:flex-row text-ink antialiased overflow-hidden font-sans">
      
      {/* ── Left Sidebar (Control Panel) ── */}
      <div className="w-full md:w-80 bg-ink text-white flex flex-col border-r border-border-warm/10 z-10 shrink-0">
        
        {/* Sidebar Header */}
        <div className="p-6 border-b border-white/[0.08] flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-orange flex items-center justify-center">
              <span className="font-sans font-extrabold text-white text-base">T</span>
            </div>
            <div>
              <h1 className="font-sans font-bold text-sm tracking-tight leading-none">CMS Admin Panel</h1>
              <span className="text-[10px] font-mono text-white/40 tracking-wider">T-SYSTEM V2.0</span>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="md:hidden p-1.5 rounded-lg bg-white/5 hover:bg-white/10 hover:text-orange transition-all"
            title="Keluar Admin"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-row md:flex-col overflow-x-auto md:overflow-x-visible p-4 gap-1 md:gap-1.5 scrollbar-none md:flex-grow">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-semibold tracking-wide transition-all whitespace-nowrap md:w-full text-left ${
                  isActive 
                    ? 'bg-orange text-white shadow-sm' 
                    : 'text-white/60 hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                <Icon size={18} />
                <span>{tab.name}</span>
              </button>
            );
          })}
        </div>

        {/* Sidebar Footer Buttons */}
        <div className="p-4 border-t border-white/[0.08] hidden md:flex flex-col gap-2">
          {/* Status Indicators */}
          <div className="flex items-center justify-between px-2 mb-2 text-xs font-mono text-white/40">
            <span>Status:</span>
            <div className="flex items-center space-x-1.5">
              <span className={`w-2 h-2 rounded-full ${saveStatus === 'saved' ? 'bg-green-500' : 'bg-orange animate-pulse'}`} />
              <span className={saveStatus === 'saved' ? 'text-green-400' : 'text-orange'}>
                {saveStatus === 'saved' ? 'Tersimpan' : 'Menyimpan...'}
              </span>
            </div>
          </div>

          <button
            onClick={() => setShowResetConfirm(true)}
            className="flex items-center justify-center space-x-2 w-full py-2.5 rounded-xl border border-white/10 text-white/70 hover:text-red-400 hover:border-red-500/30 font-semibold text-xs transition-all hover:bg-red-500/5"
          >
            <RotateCcw size={14} />
            <span>Reset ke Default</span>
          </button>
          
          <button
            onClick={onClose}
            className="flex items-center justify-center space-x-2 w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white font-semibold text-xs transition-all"
          >
            <X size={14} />
            <span>Tutup Admin</span>
          </button>

          <button
            onClick={onLogout}
            className="flex items-center justify-center space-x-2 w-full py-2.5 rounded-xl bg-red-bold hover:bg-red-700 text-white font-semibold text-xs transition-all shadow-sm"
          >
            <LogOut size={14} />
            <span>Log Out</span>
          </button>
        </div>
      </div>

      {/* ── Right Content Area ── */}
      <div className="flex-grow flex flex-col overflow-hidden bg-cream-deep/30 relative">
        
        {/* Top bar (for save stats and actions on mobile) */}
        <div className="p-6 bg-white border-b border-border-warm flex items-center justify-between shrink-0">
          <div className="text-left">
            <h2 className="text-xl font-sans font-extrabold text-ink tracking-tight capitalize">
              Pengaturan {activeTab}
            </h2>
            <p className="text-xs font-sans text-ink-light mt-0.5">
              Edit konten di bawah ini, perubahan akan langsung disimpan secara lokal.
            </p>
          </div>

          {/* Quick Header actions */}
          <div className="flex items-center space-x-3">
            <span className="hidden md:flex items-center space-x-1.5 px-3 py-1 bg-surface border border-border-warm rounded-full text-xs font-mono text-ink-mid">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-warm-pulse" />
              <span>Live Preview Aktif</span>
            </span>
            <button
              onClick={onClose}
              className="hidden md:flex items-center space-x-2 px-4 py-2 bg-orange text-white rounded-full text-xs font-bold shadow-sm hover:bg-orange-hover hover:scale-[1.02] transition-all"
            >
              <Play size={14} />
              <span>Lihat Website</span>
            </button>
          </div>
        </div>

        {/* Scrollable Form Content */}
        <div className="flex-grow overflow-y-auto p-6 md:p-8 space-y-8">
          
          {/* ════════ HERO SECTION FORM ════════ */}
          {activeTab === 'hero' && (
            <div className="max-w-[720px] space-y-6">
              
              <div className="bg-white border border-border-warm p-6 rounded-2xl shadow-xs space-y-6 text-left">
                <h3 className="text-sm font-mono font-bold text-orange uppercase tracking-wider mb-4 border-b border-border-warm pb-2">Hero Text</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-mono text-ink-light uppercase">Badge Text</label>
                    <input 
                      type="text" 
                      value={content.hero.badge} 
                      onChange={(e) => handleChange('hero', 'badge', e.target.value)}
                      className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange focus:ring-4 focus:ring-orange/10 transition-all w-full"
                    />
                  </div>
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-mono text-ink-light uppercase">Greeting</label>
                    <input 
                      type="text" 
                      value={content.hero.greeting} 
                      onChange={(e) => handleChange('hero', 'greeting', e.target.value)}
                      className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange focus:ring-4 focus:ring-orange/10 transition-all w-full"
                    />
                  </div>
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-mono text-ink-light uppercase">Role Line 1</label>
                    <input 
                      type="text" 
                      value={content.hero.role1} 
                      onChange={(e) => handleChange('hero', 'role1', e.target.value)}
                      className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange focus:ring-4 focus:ring-orange/10 transition-all w-full"
                    />
                  </div>
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-mono text-ink-light uppercase">Role Line 2 (Highlighted)</label>
                    <input 
                      type="text" 
                      value={content.hero.role2} 
                      onChange={(e) => handleChange('hero', 'role2', e.target.value)}
                      className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange focus:ring-4 focus:ring-orange/10 transition-all w-full"
                    />
                  </div>
                </div>

                <div className="flex flex-col space-y-2">
                  <label className="text-xs font-mono text-ink-light uppercase">Subtitle</label>
                  <textarea 
                    rows="3"
                    value={content.hero.subtitle} 
                    onChange={(e) => handleChange('hero', 'subtitle', e.target.value)}
                    className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange focus:ring-4 focus:ring-orange/10 transition-all w-full resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-mono text-ink-light uppercase">Primary CTA Text</label>
                    <input 
                      type="text" 
                      value={content.hero.ctaPrimary} 
                      onChange={(e) => handleChange('hero', 'ctaPrimary', e.target.value)}
                      className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange focus:ring-4 focus:ring-orange/10 transition-all w-full"
                    />
                  </div>
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-mono text-ink-light uppercase">Secondary CTA Text</label>
                    <input 
                      type="text" 
                      value={content.hero.ctaSecondary} 
                      onChange={(e) => handleChange('hero', 'ctaSecondary', e.target.value)}
                      className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange focus:ring-4 focus:ring-orange/10 transition-all w-full"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-white border border-border-warm p-6 rounded-2xl shadow-xs space-y-6 text-left">
                <h3 className="text-sm font-mono font-bold text-orange uppercase tracking-wider mb-4 border-b border-border-warm pb-2">Hero Stats (3 Cards)</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {content.hero.stats.map((stat, idx) => (
                    <div key={stat.id || idx} className="space-y-4 p-4 bg-surface border border-border-warm rounded-xl relative">
                      <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-orange/10 text-orange flex items-center justify-center text-[10px] font-bold">
                        {idx + 1}
                      </div>
                      <div className="flex flex-col space-y-2">
                        <label className="text-[10px] font-mono text-ink-light uppercase">Value (e.g. 20+)</label>
                        <input 
                          type="text" 
                          value={stat.value} 
                          onChange={(e) => handleStatChange(idx, 'value', e.target.value)}
                          className="px-3 py-2 rounded-lg bg-white border border-border-warm text-ink font-sans text-[13px] font-bold focus:outline-none focus:border-orange transition-all w-full"
                        />
                      </div>
                      <div className="flex flex-col space-y-2">
                        <label className="text-[10px] font-mono text-ink-light uppercase">Label</label>
                        <input 
                          type="text" 
                          value={stat.label} 
                          onChange={(e) => handleStatChange(idx, 'label', e.target.value)}
                          className="px-3 py-2 rounded-lg bg-white border border-border-warm text-ink font-sans text-[13px] focus:outline-none focus:border-orange transition-all w-full"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* ════════ ABOUT SECTION FORM ════════ */}
          {activeTab === 'about' && (
            <div className="max-w-[720px] space-y-6">
              
              <div className="bg-white border border-border-warm p-6 rounded-2xl shadow-xs space-y-6 text-left">
                <h3 className="text-sm font-mono font-bold text-orange uppercase tracking-wider mb-4 border-b border-border-warm pb-2">About Content</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-mono text-ink-light uppercase">Badge Label</label>
                    <input 
                      type="text" 
                      value={content.about.badge} 
                      onChange={(e) => handleChange('about', 'badge', e.target.value)}
                      className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange focus:ring-4 focus:ring-orange/10 transition-all w-full"
                    />
                  </div>
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-mono text-ink-light uppercase">Download CV Text</label>
                    <input 
                      type="text" 
                      value={content.about.downloadCvText} 
                      onChange={(e) => handleChange('about', 'downloadCvText', e.target.value)}
                      className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange focus:ring-4 focus:ring-orange/10 transition-all w-full"
                    />
                  </div>
                </div>

                <div className="flex flex-col space-y-2">
                  <label className="text-xs font-mono text-ink-light uppercase">Main Heading</label>
                  <input 
                    type="text" 
                    value={content.about.heading} 
                    onChange={(e) => handleChange('about', 'heading', e.target.value)}
                    className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange focus:ring-4 focus:ring-orange/10 transition-all w-full"
                  />
                </div>

                <div className="flex flex-col space-y-2">
                  <label className="text-xs font-mono text-ink-light uppercase">Paragraph 1</label>
                  <textarea 
                    rows="4"
                    value={content.about.paragraph1} 
                    onChange={(e) => handleChange('about', 'paragraph1', e.target.value)}
                    className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange focus:ring-4 focus:ring-orange/10 transition-all w-full resize-none"
                  />
                </div>

                <div className="flex flex-col space-y-2">
                  <label className="text-xs font-mono text-ink-light uppercase">Paragraph 2</label>
                  <textarea 
                    rows="4"
                    value={content.about.paragraph2} 
                    onChange={(e) => handleChange('about', 'paragraph2', e.target.value)}
                    className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange focus:ring-4 focus:ring-orange/10 transition-all w-full resize-none"
                  />
                </div>
              </div>

              <div className="bg-white border border-border-warm p-6 rounded-2xl shadow-xs space-y-6 text-left">
                <h3 className="text-sm font-mono font-bold text-orange uppercase tracking-wider mb-4 border-b border-border-warm pb-2">Profile Box Card</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-mono text-ink-light uppercase">Name on Card</label>
                    <input 
                      type="text" 
                      value={content.about.cardTitle} 
                      onChange={(e) => handleChange('about', 'cardTitle', e.target.value)}
                      className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange focus:ring-4 focus:ring-orange/10 transition-all w-full"
                    />
                  </div>
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-mono text-ink-light uppercase">Role Tag on Card</label>
                    <input 
                      type="text" 
                      value={content.about.cardSubtitle} 
                      onChange={(e) => handleChange('about', 'cardSubtitle', e.target.value)}
                      className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange focus:ring-4 focus:ring-orange/10 transition-all w-full"
                    />
                  </div>
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-mono text-ink-light uppercase">Status (e.g. ONLINE)</label>
                    <input 
                      type="text" 
                      value={content.about.cardStatus} 
                      onChange={(e) => handleChange('about', 'cardStatus', e.target.value)}
                      className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange focus:ring-4 focus:ring-orange/10 transition-all w-full"
                    />
                  </div>
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-mono text-ink-light uppercase">Location</label>
                    <input 
                      type="text" 
                      value={content.about.cardLocation} 
                      onChange={(e) => handleChange('about', 'cardLocation', e.target.value)}
                      className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange focus:ring-4 focus:ring-orange/10 transition-all w-full"
                    />
                  </div>
                  <div className="flex flex-col space-y-2 md:col-span-2">
                    <label className="text-xs font-mono text-ink-light uppercase">Card Labels (comma separated)</label>
                    <input 
                      type="text" 
                      value={content.about.cardInfoList || ''} 
                      onChange={(e) => handleChange('about', 'cardInfoList', e.target.value)}
                      className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange focus:ring-4 focus:ring-orange/10 transition-all w-full"
                      placeholder="e.g. Open to Remote, Based in ID, Freelance / Contract"
                    />
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* ════════ PROJECTS SECTION FORM ════════ */}
          {activeTab === 'projects' && (
            <div className="max-w-[800px] space-y-6">
              
              <div className="bg-white border border-border-warm p-6 rounded-2xl shadow-xs space-y-6 text-left">
                <h3 className="text-sm font-mono font-bold text-orange uppercase tracking-wider mb-4 border-b border-border-warm pb-2">Projects Section Info</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-mono text-ink-light uppercase">Badge Label</label>
                    <input 
                      type="text" 
                      value={content.projects.badge} 
                      onChange={(e) => handleChange('projects', 'badge', e.target.value)}
                      className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange w-full"
                    />
                  </div>
                  <div className="flex flex-col space-y-2 md:col-span-2">
                    <label className="text-xs font-mono text-ink-light uppercase">Main Heading</label>
                    <input 
                      type="text" 
                      value={content.projects.heading} 
                      onChange={(e) => handleChange('projects', 'heading', e.target.value)}
                      className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange w-full"
                    />
                  </div>
                </div>
                <div className="flex flex-col space-y-2">
                  <label className="text-xs font-mono text-ink-light uppercase">Subheading Description</label>
                  <input 
                    type="text" 
                    value={content.projects.subheading} 
                    onChange={(e) => handleChange('projects', 'subheading', e.target.value)}
                    className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange w-full"
                  />
                </div>
              </div>

              {/* Projects List Editor */}
              <div className="space-y-6">
                <div className="flex items-center justify-between text-left">
                  <h3 className="text-lg font-sans font-bold text-ink tracking-tight">Daftar Project ({content.projects.list.length})</h3>
                  <button
                    onClick={addProject}
                    className="flex items-center space-x-1.5 px-4 py-2 bg-orange text-white rounded-full text-xs font-bold hover:bg-orange-hover shadow-sm transition-all"
                  >
                    <Plus size={14} />
                    <span>Tambah Project</span>
                  </button>
                </div>

                {content.projects.list.map((proj, idx) => (
                  <div key={proj.id || idx} className="bg-white border border-border-warm p-6 rounded-2xl shadow-xs relative text-left group/card hover:border-orange/30 transition-all">
                    
                    {/* Header: Project name + Featured state + Delete */}
                    <div className="flex items-center justify-between border-b border-border-warm pb-3 mb-4">
                      <div className="flex items-center space-x-3">
                        <span className="w-6 h-6 rounded-lg bg-orange/10 text-orange flex items-center justify-center text-xs font-mono font-bold">
                          {idx + 1}
                        </span>
                        <span className="font-sans font-extrabold text-ink leading-none">{proj.title || 'Tanpa Judul'}</span>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <label className="flex items-center space-x-1.5 cursor-pointer text-xs font-mono text-ink-mid">
                          <input 
                            type="checkbox" 
                            checked={proj.featured || false} 
                            onChange={(e) => handleProjectChange(idx, 'featured', e.target.checked)}
                            className="w-3.5 h-3.5 rounded accent-orange border-border-warm text-orange"
                          />
                          <span>Featured</span>
                        </label>
                        
                        <button
                          onClick={() => removeProject(idx)}
                          className="text-ink-light hover:text-red-500 p-1 rounded-lg hover:bg-red-500/5 transition-all"
                          title="Hapus Project"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>

                    {/* Inputs */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex flex-col space-y-1.5">
                        <label className="text-[10px] font-mono text-ink-light uppercase">Judul Project</label>
                        <input 
                          type="text" 
                          value={proj.title} 
                          onChange={(e) => handleProjectChange(idx, 'title', e.target.value)}
                          className="px-3 py-2.5 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[13px] focus:outline-none focus:border-orange w-full"
                        />
                      </div>
                      <div className="flex flex-col space-y-1.5">
                        <label className="text-[10px] font-mono text-ink-light uppercase">Stack (pisahkan dengan koma)</label>
                        <input 
                          type="text" 
                          value={proj.stack.join(', ')} 
                          onChange={(e) => handleProjectChange(idx, 'stack', e.target.value)}
                          placeholder="e.g. React, Laravel, PostgreSQL"
                          className="px-3 py-2.5 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[13px] focus:outline-none focus:border-orange w-full"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col space-y-1.5 mt-4">
                      <label className="text-[10px] font-mono text-ink-light uppercase">Deskripsi</label>
                      <textarea 
                        rows="2"
                        value={proj.description} 
                        onChange={(e) => handleProjectChange(idx, 'description', e.target.value)}
                        className="px-3 py-2.5 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[13px] focus:outline-none focus:border-orange w-full resize-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                      <div className="flex flex-col space-y-1.5">
                        <label className="text-[10px] font-mono text-ink-light uppercase">GitHub URL</label>
                        <input 
                          type="text" 
                          value={proj.github} 
                          onChange={(e) => handleProjectChange(idx, 'github', e.target.value)}
                          className="px-3 py-2.5 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[13px] focus:outline-none focus:border-orange w-full"
                        />
                      </div>
                      <div className="flex flex-col space-y-1.5">
                        <label className="text-[10px] font-mono text-ink-light uppercase">Demo URL</label>
                        <input 
                          type="text" 
                          value={proj.demo} 
                          onChange={(e) => handleProjectChange(idx, 'demo', e.target.value)}
                          className="px-3 py-2.5 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[13px] focus:outline-none focus:border-orange w-full"
                        />
                      </div>
                    </div>

                  </div>
                ))}
              </div>

            </div>
          )}

          {/* ════════ EXPERIENCE SECTION FORM ════════ */}
          {activeTab === 'experience' && (
            <div className="max-w-[800px] space-y-6">
              
              <div className="bg-white border border-border-warm p-6 rounded-2xl shadow-xs space-y-6 text-left">
                <h3 className="text-sm font-mono font-bold text-orange uppercase tracking-wider mb-4 border-b border-border-warm pb-2">Experience Section Header</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-mono text-ink-light uppercase">Badge Label</label>
                    <input 
                      type="text" 
                      value={content.experience.badge} 
                      onChange={(e) => handleChange('experience', 'badge', e.target.value)}
                      className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange w-full"
                    />
                  </div>
                  <div className="flex flex-col space-y-2 md:col-span-2">
                    <label className="text-xs font-mono text-ink-light uppercase">Main Heading</label>
                    <input 
                      type="text" 
                      value={content.experience.heading} 
                      onChange={(e) => handleChange('experience', 'heading', e.target.value)}
                      className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange w-full"
                    />
                  </div>
                </div>
              </div>

              {/* Experiences List */}
              <div className="space-y-6">
                <div className="flex items-center justify-between text-left">
                  <h3 className="text-lg font-sans font-bold text-ink tracking-tight font-sans">Daftar Karir ({content.experience.list.length})</h3>
                  <button
                    onClick={addExperience}
                    className="flex items-center space-x-1.5 px-4 py-2 bg-orange text-white rounded-full text-xs font-bold hover:bg-orange-hover shadow-sm transition-all"
                  >
                    <Plus size={14} />
                    <span>Tambah Karir</span>
                  </button>
                </div>

                {content.experience.list.map((exp, idx) => (
                  <div key={exp.id || idx} className="bg-white border border-border-warm p-6 rounded-2xl shadow-xs relative text-left group/card hover:border-orange/30 transition-all">
                    
                    {/* Header */}
                    <div className="flex items-center justify-between border-b border-border-warm pb-3 mb-4">
                      <div className="flex items-center space-x-3">
                        <span className="w-6 h-6 rounded-lg bg-orange/10 text-orange flex items-center justify-center text-xs font-mono font-bold">
                          {idx + 1}
                        </span>
                        <span className="font-sans font-extrabold text-ink leading-none">{exp.role || 'Tanpa Judul Role'}</span>
                      </div>
                      
                      <button
                        onClick={() => removeExperience(idx)}
                        className="text-ink-light hover:text-red-500 p-1 rounded-lg hover:bg-red-500/5 transition-all"
                        title="Hapus Karir"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    {/* Inputs */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="flex flex-col space-y-1.5">
                        <label className="text-[10px] font-mono text-ink-light uppercase">Tahun / Durasi</label>
                        <input 
                          type="text" 
                          value={exp.year} 
                          onChange={(e) => handleExperienceChange(idx, 'year', e.target.value)}
                          placeholder="e.g. 2023 - Sekarang"
                          className="px-3 py-2.5 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[13px] focus:outline-none focus:border-orange w-full"
                        />
                      </div>
                      <div className="flex flex-col space-y-1.5">
                        <label className="text-[10px] font-mono text-ink-light uppercase">Nama Perusahaan / Tempat</label>
                        <input 
                          type="text" 
                          value={exp.company} 
                          onChange={(e) => handleExperienceChange(idx, 'company', e.target.value)}
                          className="px-3 py-2.5 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[13px] focus:outline-none focus:border-orange w-full"
                        />
                      </div>
                      <div className="flex flex-col space-y-1.5">
                        <label className="text-[10px] font-mono text-ink-light uppercase">Role Pekerjaan</label>
                        <input 
                          type="text" 
                          value={exp.role} 
                          onChange={(e) => handleExperienceChange(idx, 'role', e.target.value)}
                          className="px-3 py-2.5 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[13px] focus:outline-none focus:border-orange w-full"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col space-y-1.5 mt-4">
                      <label className="text-[10px] font-mono text-ink-light uppercase">Deskripsi</label>
                      <textarea 
                        rows="3"
                        value={exp.description} 
                        onChange={(e) => handleExperienceChange(idx, 'description', e.target.value)}
                        className="px-3 py-2.5 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[13px] focus:outline-none focus:border-orange w-full resize-none"
                      />
                    </div>

                    <div className="flex flex-col space-y-1.5 mt-4">
                      <label className="text-[10px] font-mono text-ink-light uppercase">Highlight Bullet Points (pisahkan dengan koma)</label>
                      <input 
                        type="text" 
                        value={exp.highlights.join(', ')} 
                        onChange={(e) => handleExperienceChange(idx, 'highlights', e.target.value)}
                        placeholder="e.g. Responsive layout design, Laravel REST API integration"
                        className="px-3 py-2.5 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[13px] focus:outline-none focus:border-orange w-full"
                      />
                    </div>

                  </div>
                ))}
              </div>

            </div>
          )}

          {/* ════════ SKILLS / MARQUEE SECTION FORM ════════ */}
          {activeTab === 'skills' && (
            <div className="max-w-[720px] space-y-6">
              
              <div className="bg-white border border-border-warm p-6 rounded-2xl shadow-xs space-y-6 text-left">
                <h3 className="text-sm font-mono font-bold text-orange uppercase tracking-wider mb-4 border-b border-border-warm pb-2">Skills Headings</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-mono text-ink-light uppercase">Badge Label</label>
                    <input 
                      type="text" 
                      value={content.skills.badge} 
                      onChange={(e) => handleChange('skills', 'badge', e.target.value)}
                      className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange w-full"
                    />
                  </div>
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-mono text-ink-light uppercase">Main Heading</label>
                    <input 
                      type="text" 
                      value={content.skills.heading} 
                      onChange={(e) => handleChange('skills', 'heading', e.target.value)}
                      className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange w-full"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-white border border-border-warm p-6 rounded-2xl shadow-xs space-y-6 text-left">
                <h3 className="text-sm font-mono font-bold text-orange uppercase tracking-wider mb-2 border-b border-border-warm pb-2">Marquee running text</h3>
                <div className="flex flex-col space-y-2">
                  <label className="text-xs font-mono text-ink-light uppercase">Marquee Tech Items (pisahkan dengan koma)</label>
                  <textarea 
                    rows="3"
                    value={content.marquee.items} 
                    onChange={(e) => handleChange('marquee', 'items', e.target.value)}
                    className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange w-full resize-none"
                  />
                  <span className="text-[10px] font-sans text-ink-light leading-relaxed">
                    Catatan: Item running text akan digabungkan menggunakan pemisah dekoratif (  &middot;  ) dan bergulir secara horizontal di bagian bawah Hero.
                  </span>
                </div>
              </div>

            </div>
          )}

          {/* ════════ CONTACT SECTION FORM ════════ */}
          {activeTab === 'contact' && (
            <div className="max-w-[720px] space-y-6">
              
              <div className="bg-white border border-border-warm p-6 rounded-2xl shadow-xs space-y-6 text-left">
                <h3 className="text-sm font-mono font-bold text-orange uppercase tracking-wider mb-4 border-b border-border-warm pb-2">Contact Info & Heading</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-mono text-ink-light uppercase">Badge Label</label>
                    <input 
                      type="text" 
                      value={content.contact.badge} 
                      onChange={(e) => handleChange('contact', 'badge', e.target.value)}
                      className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange w-full"
                    />
                  </div>
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-mono text-ink-light uppercase">Heading</label>
                    <input 
                      type="text" 
                      value={content.contact.heading} 
                      onChange={(e) => handleChange('contact', 'heading', e.target.value)}
                      className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange w-full"
                    />
                  </div>
                </div>

                <div className="flex flex-col space-y-2">
                  <label className="text-xs font-mono text-ink-light uppercase">Subheading / Description</label>
                  <textarea 
                    rows="2"
                    value={content.contact.subheading} 
                    onChange={(e) => handleChange('contact', 'subheading', e.target.value)}
                    className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange w-full resize-none"
                  />
                </div>
              </div>

              <div className="bg-white border border-border-warm p-6 rounded-2xl shadow-xs space-y-6 text-left">
                <h3 className="text-sm font-mono font-bold text-orange uppercase tracking-wider mb-4 border-b border-border-warm pb-2">Contact Sidebar Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-mono text-ink-light uppercase">Preferred Action Method</label>
                    <select
                      value={content.contact.preferredMethod || 'whatsapp'}
                      onChange={(e) => handleChange('contact', 'preferredMethod', e.target.value)}
                      className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange focus:ring-4 focus:ring-orange/10 transition-all w-full"
                    >
                      <option value="whatsapp">Redirect to WhatsApp Chat</option>
                      <option value="email">Open Email Client (mailto:)</option>
                    </select>
                  </div>
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-mono text-ink-light uppercase">WhatsApp Number (e.g. 628xxx)</label>
                    <input 
                      type="text" 
                      value={content.contact.whatsappNumber || ''} 
                      onChange={(e) => handleChange('contact', 'whatsappNumber', e.target.value)}
                      placeholder="e.g. 6285158129774"
                      className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange focus:ring-4 focus:ring-orange/10 transition-all w-full"
                    />
                  </div>
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-mono text-ink-light uppercase">Email Label</label>
                    <input 
                      type="text" 
                      value={content.contact.emailLabel} 
                      onChange={(e) => handleChange('contact', 'emailLabel', e.target.value)}
                      className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange w-full"
                    />
                  </div>
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-mono text-ink-light uppercase">Email Value</label>
                    <input 
                      type="email" 
                      value={content.contact.emailValue} 
                      onChange={(e) => handleChange('contact', 'emailValue', e.target.value)}
                      className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange w-full"
                    />
                  </div>
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-mono text-ink-light uppercase">Location Label</label>
                    <input 
                      type="text" 
                      value={content.contact.locationLabel} 
                      onChange={(e) => handleChange('contact', 'locationLabel', e.target.value)}
                      className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange w-full"
                    />
                  </div>
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-mono text-ink-light uppercase">Location Value</label>
                    <input 
                      type="text" 
                      value={content.contact.locationValue} 
                      onChange={(e) => handleChange('contact', 'locationValue', e.target.value)}
                      className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange w-full"
                    />
                  </div>
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-mono text-ink-light uppercase">Availability Label</label>
                    <input 
                      type="text" 
                      value={content.contact.statusLabel} 
                      onChange={(e) => handleChange('contact', 'statusLabel', e.target.value)}
                      className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange w-full"
                    />
                  </div>
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-mono text-ink-light uppercase">Availability Value</label>
                    <input 
                      type="text" 
                      value={content.contact.statusValue} 
                      onChange={(e) => handleChange('contact', 'statusValue', e.target.value)}
                      className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange w-full"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-white border border-border-warm p-6 rounded-2xl shadow-xs space-y-6 text-left">
                <h3 className="text-sm font-mono font-bold text-orange uppercase tracking-wider mb-4 border-b border-border-warm pb-2">Form Labels & Feedback</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-mono text-ink-light uppercase">Name Field Label</label>
                    <input 
                      type="text" 
                      value={content.contact.formNameLabel} 
                      onChange={(e) => handleChange('contact', 'formNameLabel', e.target.value)}
                      className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange w-full"
                    />
                  </div>
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-mono text-ink-light uppercase">Email Field Label</label>
                    <input 
                      type="text" 
                      value={content.contact.formEmailLabel} 
                      onChange={(e) => handleChange('contact', 'formEmailLabel', e.target.value)}
                      className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange w-full"
                    />
                  </div>
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-mono text-ink-light uppercase">Message Field Label</label>
                    <input 
                      type="text" 
                      value={content.contact.formMessageLabel} 
                      onChange={(e) => handleChange('contact', 'formMessageLabel', e.target.value)}
                      className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange w-full"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-mono text-ink-light uppercase">Submit Button Text</label>
                    <input 
                      type="text" 
                      value={content.contact.formSubmitText} 
                      onChange={(e) => handleChange('contact', 'formSubmitText', e.target.value)}
                      className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange w-full"
                    />
                  </div>
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-mono text-ink-light uppercase">Success Title</label>
                    <input 
                      type="text" 
                      value={content.contact.formSuccessTitle} 
                      onChange={(e) => handleChange('contact', 'formSuccessTitle', e.target.value)}
                      className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange w-full"
                    />
                  </div>
                </div>

                <div className="flex flex-col space-y-2">
                  <label className="text-xs font-mono text-ink-light uppercase">Success Description</label>
                  <textarea 
                    rows="2"
                    value={content.contact.formSuccessDesc} 
                    onChange={(e) => handleChange('contact', 'formSuccessDesc', e.target.value)}
                    className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange w-full resize-none"
                  />
                </div>
              </div>

            </div>
          )}

          {/* ════════ FOOTER SECTION FORM ════════ */}
          {activeTab === 'footer' && (
            <div className="max-w-[720px] space-y-6">
              
              <div className="bg-white border border-border-warm p-6 rounded-2xl shadow-xs space-y-6 text-left">
                <h3 className="text-sm font-mono font-bold text-orange uppercase tracking-wider mb-4 border-b border-border-warm pb-2">Footer Settings</h3>
                
                <div className="flex flex-col space-y-2">
                  <label className="text-xs font-mono text-ink-light uppercase">Copyright Text</label>
                  <input 
                    type="text" 
                    value={content.footer.copyright} 
                    onChange={(e) => handleChange('footer', 'copyright', e.target.value)}
                    className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange focus:ring-4 focus:ring-orange/10 transition-all w-full"
                  />
                </div>

                <div className="flex flex-col space-y-2">
                  <label className="text-xs font-mono text-ink-light uppercase">Tagline (e.g. Crafted with precision & ☕)</label>
                  <input 
                    type="text" 
                    value={content.footer.tagline} 
                    onChange={(e) => handleChange('footer', 'tagline', e.target.value)}
                    className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange focus:ring-4 focus:ring-orange/10 transition-all w-full"
                  />
                </div>
              </div>

            </div>
          )}

          {/* ════════ SECURITY SECTION FORM ════════ */}
          {activeTab === 'security' && (
            <div className="max-w-[720px] space-y-6">
              
              <div className="bg-white border border-border-warm p-6 rounded-2xl shadow-xs space-y-6 text-left">
                <h3 className="text-sm font-mono font-bold text-orange uppercase tracking-wider mb-4 border-b border-border-warm pb-2">Kredensial Keamanan CMS</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-mono text-ink-light uppercase">Username Admin Baru</label>
                    <input 
                      type="text" 
                      value={content.auth?.username || 'tegar'} 
                      onChange={(e) => handleChange('auth', 'username', e.target.value)}
                      className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange focus:ring-4 focus:ring-orange/10 transition-all w-full"
                    />
                  </div>
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs font-mono text-ink-light uppercase">Password Admin Baru</label>
                    <input 
                      type="text" 
                      value={content.auth?.password || 'tegarportfolio'} 
                      onChange={(e) => handleChange('auth', 'password', e.target.value)}
                      className="px-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] focus:outline-none focus:border-orange focus:ring-4 focus:ring-orange/10 transition-all w-full"
                    />
                  </div>
                </div>
                <span className="text-[11px] font-sans text-ink-light leading-relaxed block mt-2">
                  Catatan: Kredensial ini digunakan untuk masuk ke Admin Panel. Ganti password default Anda demi keamanan dan simpan baik-baik.
                </span>
              </div>

            </div>
          )}

        </div>

        {/* Mobile quick footer actions */}
        <div className="p-4 bg-ink text-white md:hidden border-t border-white/[0.08] flex items-center justify-between shrink-0">
          <div className="flex space-x-2">
            <button
              onClick={() => setShowResetConfirm(true)}
              className="flex items-center space-x-1 px-2.5 py-1.5 rounded-lg border border-white/10 text-white/70 hover:text-red-400 text-xs font-semibold"
            >
              <RotateCcw size={12} />
              <span>Reset</span>
            </button>
            <button
              onClick={onLogout}
              className="flex items-center space-x-1 px-2.5 py-1.5 rounded-lg bg-red-bold/20 text-red-400 hover:bg-red-bold/30 text-xs font-semibold"
            >
              <span>Keluar</span>
            </button>
          </div>
          
          <div className="flex items-center space-x-1.5 text-[10px] font-mono text-white/40">
            <span className={`w-1.5 h-1.5 rounded-full ${saveStatus === 'saved' ? 'bg-green-500' : 'bg-orange animate-pulse'}`} />
            <span>{saveStatus === 'saved' ? 'Tersimpan' : 'Menyimpan...'}</span>
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 bg-orange text-white rounded-full text-xs font-bold shadow-sm"
          >
            Tutup
          </button>
        </div>

      </div>

      {/* ── RESET TO DEFAULT CONFIRMATION MODAL ── */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-50 bg-ink/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-border-warm p-6 rounded-2xl shadow-warm-lg max-w-sm w-full text-center space-y-6 animate-scale-up">
            <div className="w-12 h-12 rounded-full bg-red-light text-red-bold flex items-center justify-center mx-auto">
              <RotateCcw size={20} />
            </div>
            
            <div className="space-y-2">
              <h4 className="font-sans font-bold text-lg text-ink">Reset Konten Portfolio?</h4>
              <p className="text-xs font-sans text-ink-mid">
                Tindakan ini akan mengembalikan seluruh teks dan daftar project ke data default asli. Perubahan yang Anda lakukan akan terhapus secara permanen.
              </p>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => setShowResetConfirm(false)}
                className="flex-grow py-2.5 rounded-xl border border-border-warm text-ink font-semibold text-xs transition-all hover:bg-surface"
              >
                Batal
              </button>
              <button
                onClick={handleReset}
                className="flex-grow py-2.5 rounded-xl bg-red-bold text-white font-semibold text-xs transition-all hover:bg-red-700 shadow-sm"
              >
                Ya, Reset Konten
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminPanel;
