import { useState, useRef } from 'react';
import { useContent } from '../context/contentStore';
import {
  User,
  Settings,
  Layers,
  Grid,
  Wrench,
  Mail,
  X,
  RotateCcw,
  Plus,
  Trash2,
  Sparkles,
  Lock,
  LogOut,
} from 'lucide-react';
import { TDotMark } from './TDotLogo';

const InputField = ({ label, value, onChange, type = 'text', placeholder = '' }) => (
  <div className="flex flex-col gap-1.5">
    <label className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
      {label}
    </label>
    <input
      type={type}
      value={value || ''}
      onChange={onChange}
      placeholder={placeholder}
      className="px-3.5 py-2.5 bg-bg border border-border text-text-primary font-sans text-sm focus:outline-none focus:border-line-light rounded-sm w-full"
    />
  </div>
);

const TextAreaField = ({ label, value, onChange, rows = 3 }) => (
  <div className="flex flex-col gap-1.5">
    <label className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
      {label}
    </label>
    <textarea
      rows={rows}
      value={value || ''}
      onChange={onChange}
      className="px-3.5 py-2.5 bg-bg border border-border text-text-primary font-sans text-sm focus:outline-none focus:border-line-light rounded-sm w-full resize-none"
    />
  </div>
);

const AdminPanel = ({ onClose, onLogout }) => {
  const { content, updateContent, resetContent } = useContent();
  const [activeTab, setActiveTab] = useState('hero');
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [saveStatus, setSaveStatus] = useState('saved');
  const saveTimerRef = useRef(null);

  const markSavedSoon = () => {
    setSaveStatus('saving');
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => setSaveStatus('saved'), 300);
  };

  const tabs = [
    { id: 'hero', name: '01 Hero', icon: Sparkles },
    { id: 'projects', name: '02 Proyek', icon: Layers },
    { id: 'capabilities', name: '03 Kapabilitas', icon: Grid },
    { id: 'tools', name: '04 Tools', icon: Wrench },
    { id: 'about', name: '05 Tentang', icon: User },
    { id: 'contact', name: '06 Kontak', icon: Mail },
    { id: 'footer', name: 'Footer', icon: Settings },
    { id: 'security', name: 'Keamanan', icon: Lock },
  ];

  const handleChange = (section, field, value) => {
    markSavedSoon();
    updateContent(section, { [field]: value });
  };

  const handleProjectChange = (idx, field, value) => {
    markSavedSoon();
    const updated = [...content.projects.list];
    if (field === 'badges') {
      updated[idx] = {
        ...updated[idx],
        badges: value
          .split(',')
          .map((s) => s.trim().toUpperCase())
          .filter(Boolean),
      };
    } else if (field.startsWith('spec.')) {
      const specKey = field.split('.')[1];
      updated[idx] = {
        ...updated[idx],
        spec: {
          ...updated[idx].spec,
          [specKey]: value,
        },
      };
    } else {
      updated[idx] = { ...updated[idx], [field]: value };
    }
    updateContent('projects', { list: updated });
  };

  const addProject = () => {
    const nextNum = content.projects.list.length + 1;
    const nextId =
      content.projects.list.length > 0
        ? Math.max(...content.projects.list.map((p) => p.id)) + 1
        : 1;
    const newProject = {
      id: nextId,
      code: `PRJ-0${nextNum}`,
      title: 'PROYEK BARU',
      subtitle: 'Deskripsi singkat',
      badges: ['WEBAR'],
      spec: {
        platform: 'Web',
        engine: 'three.js, MindAR',
        tracking: 'Marker',
        status: 'Prototipe',
      },
      problem: '[ISI]',
      solution: '[ISI]',
      technicalDetail: '',
      resultLabel: 'Hasil',
      result: '[ISI]',
      demoUrl: '',
      githubUrl: '',
      image: '',
      imageAlt: 'Tangkapan layar proyek baru',
      isFirstDemo: false,
      comingSoon: false,
    };
    updateContent('projects', { list: [...content.projects.list, newProject] });
  };

  const removeProject = (idx) => {
    const updated = content.projects.list.filter((_, i) => i !== idx);
    updateContent('projects', { list: updated });
  };

  const handleReset = () => {
    resetContent();
    setShowResetConfirm(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-bg flex flex-col md:flex-row font-sans text-text-primary overflow-hidden">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-surface border-b md:border-b-0 md:border-r border-border flex flex-col justify-between shrink-0">
        <div>
          <div className="p-5 border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-3">
              <TDotMark size={22} className="text-text-primary" />
              <div className="leading-none">
                <span className="block font-sans font-extrabold text-sm text-text-primary uppercase">
                  TWD CMS
                </span>
                <span className="block font-mono text-[10px] uppercase tracking-widest text-text-muted mt-1">
                  MONOCHROME V2
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="md:hidden p-1.5 border border-border text-text-secondary hover:text-text-primary"
              aria-label="Tutup admin panel"
            >
              <X size={16} />
            </button>
          </div>

          <nav className="p-2 flex md:flex-col gap-1 overflow-x-auto md:overflow-x-visible">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2.5 px-3 py-2.5 font-mono text-xs uppercase tracking-wider whitespace-nowrap transition-colors duration-fast border ${
                    isActive
                      ? 'border-line-light bg-bg text-text-primary'
                      : 'border-transparent text-text-secondary hover:text-text-primary hover:border-border'
                  }`}
                >
                  <Icon size={14} />
                  <span>{tab.name}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="hidden md:block p-4 border-t border-border space-y-2">
          <div className="font-mono text-[10px] uppercase tracking-widest text-text-muted mb-2">
            STATUS: {saveStatus === 'saved' ? 'TERSIMPAN LOKAL' : 'MENYIMPAN...'}
          </div>
          <button
            type="button"
            onClick={() => setShowResetConfirm(true)}
            className="w-full py-2 px-3 border border-border text-text-secondary hover:border-line-light hover:text-text-primary font-mono text-[11px] uppercase tracking-widest flex items-center justify-center gap-2 transition-colors duration-fast"
          >
            <RotateCcw size={13} />
            <span>Reset Default</span>
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="w-full py-2 px-3 border border-border text-text-secondary hover:border-line-light hover:text-text-primary font-mono text-[11px] uppercase tracking-widest flex items-center justify-center gap-2 transition-colors duration-fast"
          >
            <LogOut size={13} />
            <span>Keluar</span>
          </button>
        </div>
      </aside>

      {/* Main Editor */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-14 px-6 border-b border-border bg-surface flex items-center justify-between shrink-0">
          <h1 className="font-mono text-xs uppercase tracking-widest text-text-primary">
            EDIT // {tabs.find((t) => t.id === activeTab)?.name}
          </h1>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-1.5 border border-line-light text-text-primary font-mono text-xs uppercase tracking-widest hover:bg-text-primary hover:text-bg transition-colors duration-fast"
            >
              Tutup &amp; Lihat Web
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
          {activeTab === 'hero' && (
            <div className="max-w-2xl border border-border bg-surface p-6 space-y-4">
              <InputField
                label="Mono Label"
                value={content.hero.monoLabel}
                onChange={(e) => handleChange('hero', 'monoLabel', e.target.value)}
              />
              <InputField
                label="Judul Utama"
                value={content.hero.title}
                onChange={(e) => handleChange('hero', 'title', e.target.value)}
              />
              <InputField
                label="Tagline"
                value={content.hero.tagline}
                onChange={(e) => handleChange('hero', 'tagline', e.target.value)}
              />
              <InputField
                label="Sub Judul"
                value={content.hero.subtitle}
                onChange={(e) => handleChange('hero', 'subtitle', e.target.value)}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputField
                  label="CTA Utama"
                  value={content.hero.ctaPrimary}
                  onChange={(e) => handleChange('hero', 'ctaPrimary', e.target.value)}
                />
                <InputField
                  label="CTA Sekunder"
                  value={content.hero.ctaSecondary}
                  onChange={(e) => handleChange('hero', 'ctaSecondary', e.target.value)}
                />
              </div>
            </div>
          )}

          {activeTab === 'projects' && (
            <div className="max-w-4xl space-y-6">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={addProject}
                  className="inline-flex items-center gap-2 px-4 py-2 border border-line-light text-text-primary font-mono text-xs uppercase tracking-widest hover:bg-text-primary hover:text-bg transition-colors duration-fast"
                >
                  <Plus size={14} />
                  <span>Tambah Proyek</span>
                </button>
              </div>

              {content.projects.list.map((proj, idx) => (
                <div key={proj.id} className="border border-border bg-surface p-6 space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-border">
                    <span className="font-mono text-xs uppercase tracking-widest text-text-secondary">
                      {proj.code} — {proj.title}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeProject(idx)}
                      className="p-1.5 border border-border text-text-muted hover:text-text-primary hover:border-line-light"
                      aria-label={`Hapus ${proj.title}`}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <InputField
                      label="Judul Proyek"
                      value={proj.title}
                      onChange={(e) => handleProjectChange(idx, 'title', e.target.value)}
                    />
                    <InputField
                      label="Subjudul"
                      value={proj.subtitle}
                      onChange={(e) => handleProjectChange(idx, 'subtitle', e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <InputField
                      label="Badges (pisahkan koma)"
                      value={(proj.badges || []).join(', ')}
                      onChange={(e) => handleProjectChange(idx, 'badges', e.target.value)}
                    />
                    <InputField
                      label="Path / URL Gambar Screenshot"
                      value={proj.image}
                      placeholder="/images/proyek.jpg"
                      onChange={(e) => handleProjectChange(idx, 'image', e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <InputField
                      label="Platform"
                      value={proj.spec?.platform}
                      onChange={(e) => handleProjectChange(idx, 'spec.platform', e.target.value)}
                    />
                    <InputField
                      label="Engine"
                      value={proj.spec?.engine}
                      onChange={(e) => handleProjectChange(idx, 'spec.engine', e.target.value)}
                    />
                    <InputField
                      label="Tracking"
                      value={proj.spec?.tracking}
                      onChange={(e) => handleProjectChange(idx, 'spec.tracking', e.target.value)}
                    />
                    <InputField
                      label="Status"
                      value={proj.spec?.status}
                      onChange={(e) => handleProjectChange(idx, 'spec.status', e.target.value)}
                    />
                  </div>

                  <TextAreaField
                    label="Masalah"
                    value={proj.problem}
                    onChange={(e) => handleProjectChange(idx, 'problem', e.target.value)}
                  />
                  <TextAreaField
                    label="Solusi"
                    value={proj.solution}
                    onChange={(e) => handleProjectChange(idx, 'solution', e.target.value)}
                  />
                  <TextAreaField
                    label={proj.resultLabel || 'Hasil / Konsep'}
                    value={proj.result}
                    onChange={(e) => handleProjectChange(idx, 'result', e.target.value)}
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <InputField
                      label="Link Demo"
                      value={proj.demoUrl}
                      onChange={(e) => handleProjectChange(idx, 'demoUrl', e.target.value)}
                    />
                    <InputField
                      label="Link GitHub"
                      value={proj.githubUrl}
                      onChange={(e) => handleProjectChange(idx, 'githubUrl', e.target.value)}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'capabilities' && (
            <div className="max-w-2xl space-y-4">
              {content.capabilities.items.map((item, idx) => (
                <div
                  key={item.number}
                  className="border border-border bg-surface p-6 space-y-4"
                >
                  <InputField
                    label={`Sel ${item.number} — Judul`}
                    value={item.title}
                    onChange={(e) => {
                      const updated = [...content.capabilities.items];
                      updated[idx] = { ...updated[idx], title: e.target.value };
                      handleChange('capabilities', 'items', updated);
                    }}
                  />
                  <TextAreaField
                    label={`Sel ${item.number} — Deskripsi`}
                    rows={2}
                    value={item.description}
                    onChange={(e) => {
                      const updated = [...content.capabilities.items];
                      updated[idx] = { ...updated[idx], description: e.target.value };
                      handleChange('capabilities', 'items', updated);
                    }}
                  />
                </div>
              ))}
            </div>
          )}

          {activeTab === 'tools' && (
            <div className="max-w-2xl border border-border bg-surface p-6 space-y-4">
              {content.tools.categories.map((cat, idx) => (
                <InputField
                  key={cat.label}
                  label={`${cat.label} (pisahkan koma)`}
                  value={cat.items.join(', ')}
                  onChange={(e) => {
                    const updated = [...content.tools.categories];
                    updated[idx] = {
                      ...updated[idx],
                      items: e.target.value
                        .split(',')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    };
                    handleChange('tools', 'categories', updated);
                  }}
                />
              ))}
              <InputField
                label="Lainnya (pisahkan koma)"
                value={content.tools.otherItems.join(', ')}
                onChange={(e) =>
                  handleChange(
                    'tools',
                    'otherItems',
                    e.target.value
                      .split(',')
                      .map((s) => s.trim())
                      .filter(Boolean)
                  )
                }
              />
            </div>
          )}

          {activeTab === 'about' && (
            <div className="max-w-2xl border border-border bg-surface p-6 space-y-4">
              <InputField
                label="Nama / Heading"
                value={content.about.heading}
                onChange={(e) => handleChange('about', 'heading', e.target.value)}
              />
              <TextAreaField
                label="Bio (2-3 kalimat)"
                rows={4}
                value={content.about.bio}
                onChange={(e) => handleChange('about', 'bio', e.target.value)}
              />
              <InputField
                label="Lokasi"
                value={content.about.location}
                onChange={(e) => handleChange('about', 'location', e.target.value)}
              />
            </div>
          )}

          {activeTab === 'contact' && (
            <div className="max-w-2xl border border-border bg-surface p-6 space-y-4">
              <InputField
                label="Heading"
                value={content.contact.heading}
                onChange={(e) => handleChange('contact', 'heading', e.target.value)}
              />
              <InputField
                label="Email"
                value={content.contact.email}
                onChange={(e) => handleChange('contact', 'email', e.target.value)}
              />
              <InputField
                label="WhatsApp (tampilan)"
                value={content.contact.whatsappDisplay}
                onChange={(e) => handleChange('contact', 'whatsappDisplay', e.target.value)}
              />
              <InputField
                label="URL LinkedIn"
                value={content.contact.linkedinUrl}
                onChange={(e) => handleChange('contact', 'linkedinUrl', e.target.value)}
              />
              <InputField
                label="URL GitHub"
                value={content.contact.githubUrl}
                onChange={(e) => handleChange('contact', 'githubUrl', e.target.value)}
              />
            </div>
          )}

          {activeTab === 'footer' && (
            <div className="max-w-2xl border border-border bg-surface p-6 space-y-4">
              <InputField
                label="Copyright"
                value={content.footer.copyright}
                onChange={(e) => handleChange('footer', 'copyright', e.target.value)}
              />
              <InputField
                label="Lokasi"
                value={content.footer.location}
                onChange={(e) => handleChange('footer', 'location', e.target.value)}
              />
            </div>
          )}

          {activeTab === 'security' && (
            <div className="max-w-2xl border border-border bg-surface p-6 space-y-4">
              <InputField
                label="Username Admin"
                value={content.auth?.username}
                onChange={(e) => handleChange('auth', 'username', e.target.value)}
              />
              <InputField
                label="Password Admin"
                value={content.auth?.password}
                onChange={(e) => handleChange('auth', 'password', e.target.value)}
              />
            </div>
          )}
        </div>
      </div>

      {/* Reset Confirmation Modal */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-50 bg-bg/85 flex items-center justify-center p-4">
          <div className="bg-surface border border-line-light p-6 max-w-sm w-full space-y-4">
            <h4 className="font-sans font-bold text-lg text-text-primary">
              Reset Konten ke Default?
            </h4>
            <p className="text-xs text-text-secondary">
              Seluruh perubahan lokal akan dihapus dan kembali ke konten bawaan.
            </p>
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowResetConfirm(false)}
                className="flex-1 py-2 border border-border text-text-primary font-mono text-xs uppercase tracking-widest hover:border-line-light"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="flex-1 py-2 border border-line-light bg-text-primary text-bg font-mono text-xs uppercase tracking-widest hover:bg-transparent hover:text-text-primary"
              >
                Ya, Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
