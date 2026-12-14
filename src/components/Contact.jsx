import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MessageSquare, ArrowUpRight, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { useContent } from '../context/contentStore';
import { ViewfinderBrackets } from './ViewfinderBrackets';

const Contact = () => {
  const { content } = useContent();
  const { contact } = content;
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSendWhatsApp = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.message) return;
    const text = `Halo Tegar, saya ${formData.name}${formData.email ? ` (${formData.email})` : ''}.\n\n${formData.message}`;
    const url = `${contact.whatsappHref}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const rawLinkedinUrl = contact.linkedinUrl?.trim() || '';
  const linkedinHasUrl = Boolean(rawLinkedinUrl && rawLinkedinUrl !== '[ISI]');
  const linkedinHref = linkedinHasUrl
    ? /^https?:\/\//i.test(rawLinkedinUrl)
      ? rawLinkedinUrl
      : `https://${rawLinkedinUrl}`
    : '';

  return (
    <section
      id="kontak"
      className="relative py-20 sm:py-28 bg-bg border-b border-border"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 mb-10 border-b border-border">
          <div>
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="font-mono text-xs uppercase tracking-widest text-text-muted">
                {contact.sectionNumber}
              </span>
              <span className="w-4 h-px bg-border" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-widest text-text-secondary">
                {contact.badge}
              </span>
            </div>
            <h2 className="font-sans font-extrabold text-3xl sm:text-5xl text-text-primary tracking-tight">
              {contact.heading}
            </h2>
          </div>
          <span className="font-mono text-xs uppercase tracking-widest text-text-muted">
            DIRECT CHANNEL
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Direct Contact Channels */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 border border-border bg-surface divide-y divide-border"
          >
            {/* Email */}
            <a
              href={`mailto:${contact.email}`}
              className="group p-5 sm:p-6 flex items-center justify-between gap-4 hover:bg-bg transition-colors duration-fast"
            >
              <div className="flex items-center gap-4 min-w-0">
                <span className="w-10 h-10 border border-border bg-bg flex items-center justify-center text-text-primary shrink-0 group-hover:border-line-light transition-colors duration-fast">
                  <Mail size={16} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted block">
                    Email
                  </span>
                  <span className="font-mono text-xs sm:text-sm text-text-primary break-all">
                    {contact.email}
                  </span>
                </div>
              </div>
              <ArrowUpRight
                size={16}
                aria-hidden="true"
                className="text-text-muted group-hover:text-text-primary shrink-0 transition-colors duration-fast"
              />
            </a>

            {/* WhatsApp */}
            <a
              href={contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-5 sm:p-6 flex items-center justify-between gap-4 hover:bg-bg transition-colors duration-fast"
            >
              <div className="flex items-center gap-4 min-w-0">
                <span className="w-10 h-10 border border-border bg-bg flex items-center justify-center text-text-primary shrink-0 group-hover:border-line-light transition-colors duration-fast">
                  <MessageSquare size={16} aria-hidden="true" />
                </span>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted block">
                    WhatsApp
                  </span>
                  <span className="font-mono text-xs sm:text-sm text-text-primary">
                    {contact.whatsappDisplay}
                  </span>
                </div>
              </div>
              <ArrowUpRight
                size={16}
                aria-hidden="true"
                className="text-text-muted group-hover:text-text-primary shrink-0 transition-colors duration-fast"
              />
            </a>

            {/* LinkedIn */}
            {linkedinHasUrl ? (
              <a
                href={linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 sm:p-6 flex items-center justify-between gap-4 hover:bg-bg transition-colors duration-fast"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span className="w-10 h-10 border border-border bg-bg flex items-center justify-center text-text-primary shrink-0 group-hover:border-line-light transition-colors duration-fast">
                    <LinkedinIcon size={16} />
                  </span>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted block">
                      LinkedIn
                    </span>
                    <span className="font-mono text-xs sm:text-sm text-text-primary">
                      {contact.linkedinName}
                    </span>
                  </div>
                </div>
                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                  className="text-text-muted group-hover:text-text-primary shrink-0 transition-colors duration-fast"
                />
              </a>
            ) : (
              <div className="p-5 sm:p-6 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4 min-w-0">
                  <span className="w-10 h-10 border border-border bg-bg flex items-center justify-center text-text-secondary shrink-0">
                    <LinkedinIcon size={16} />
                  </span>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted block">
                      LinkedIn
                    </span>
                    <span className="font-mono text-xs sm:text-sm text-text-primary">
                      {contact.linkedinName}
                    </span>
                  </div>
                </div>
                <span className="px-2 py-1 border border-border bg-bg font-mono text-[10px] uppercase tracking-widest text-text-muted shrink-0">
                  [ISI: URL LinkedIn]
                </span>
              </div>
            )}

            {/* GitHub */}
            <a
              href={contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-5 sm:p-6 flex items-center justify-between gap-4 hover:bg-bg transition-colors duration-fast"
            >
              <div className="flex items-center gap-4 min-w-0">
                <span className="w-10 h-10 border border-border bg-bg flex items-center justify-center text-text-primary shrink-0 group-hover:border-line-light transition-colors duration-fast">
                  <GithubIcon size={16} />
                </span>
                <div className="min-w-0">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted block">
                    GitHub
                  </span>
                  <span className="font-mono text-xs sm:text-sm text-text-primary break-all">
                    {contact.githubUrl}
                  </span>
                </div>
              </div>
              <ArrowUpRight
                size={16}
                aria-hidden="true"
                className="text-text-muted group-hover:text-text-primary shrink-0 transition-colors duration-fast"
              />
            </a>
          </motion.div>

          {/* Right: Quick Brief Composer */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.22, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative border border-border bg-surface p-6 sm:p-8"
          >
            <ViewfinderBrackets size="sm" />

            <div className="mb-6 pb-4 border-b border-border">
              <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted block mb-1">
                KIRIM BRIEF SINGKAT
              </span>
              <p className="font-sans text-sm text-text-secondary">
                Pesan diarahkan langsung ke WhatsApp untuk diskusi cepat.
              </p>
            </div>

            <form onSubmit={handleSendWhatsApp} className="space-y-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-[10px] uppercase tracking-widest text-text-muted mb-1.5"
                >
                  Nama
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Nama Anda"
                  className="w-full px-3.5 py-2.5 bg-bg border border-border text-text-primary font-sans text-sm placeholder:text-text-muted focus:border-line-light focus:outline-none rounded-sm transition-colors duration-fast"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-[10px] uppercase tracking-widest text-text-muted mb-1.5"
                >
                  Email (Opsional)
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="nama@domain.com"
                  className="w-full px-3.5 py-2.5 bg-bg border border-border text-text-primary font-sans text-sm placeholder:text-text-muted focus:border-line-light focus:outline-none rounded-sm transition-colors duration-fast"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[10px] uppercase tracking-widest text-text-muted mb-1.5"
                >
                  Ide / Kebutuhan AR
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={3}
                  required
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Ceritakan singkat konsep atau target platformnya..."
                  className="w-full px-3.5 py-2.5 bg-bg border border-border text-text-primary font-sans text-sm placeholder:text-text-muted focus:border-line-light focus:outline-none rounded-sm resize-none transition-colors duration-fast"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 px-4 border border-line-light text-text-primary font-mono text-xs uppercase tracking-widest rounded-sm inline-flex items-center justify-center gap-2 hover:bg-text-primary hover:text-bg transition-colors duration-fast"
              >
                <Send size={13} aria-hidden="true" />
                <span>Kirim via WhatsApp</span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
