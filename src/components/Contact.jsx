import React, { useState } from 'react';
import { Check, Mail, MapPin } from 'lucide-react';
import { motion as m, AnimatePresence } from 'framer-motion';
import { useContent } from '../context/ContentContext';

const GithubIcon = ({ size = 20, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 20, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const DribbbleIcon = ({ size = 20, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.49-11.05 1-11.6 8.56" />
  </svg>
);

const Contact = () => {
  const { content } = useContent();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);

    // Simulate premium send delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

      const name = formData.name;
      const email = formData.email;
      const message = formData.message;

      // Handle preferred method redirection
      const method = content.contact.preferredMethod || 'whatsapp';
      if (method === 'whatsapp') {
        const whatsappNumber = content.contact.whatsappNumber || '6285158129774';
        const formattedMsg = `Halo Tegar, saya *${name}* (${email}).\n\n*Pesan:*\n${message}`;
        const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(formattedMsg)}`;
        window.open(waUrl, '_blank');
      } else {
        const emailValue = content.contact.emailValue || 'tegarwisnudanuartha@gmail.com';
        const subject = `Contact Form: ${name}`;
        const bodyText = `Nama: ${name}\nEmail: ${email}\n\nPesan:\n${message}`;
        const mailtoUrl = `mailto:${emailValue}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
        window.open(mailtoUrl, '_self');
      }

      setFormData({ name: '', email: '', message: '' });

      // Reset success state after 5 seconds
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1500);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-[160px] bg-cream overflow-hidden border-t border-border-warm"
    >
      <div className="max-w-[1100px] mx-auto px-6 relative z-10">

        {/* Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

          {/* Left Column (6-col) */}
          <m.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex flex-col justify-between self-stretch text-left"
          >
            <div className="space-y-8">
              <span className="text-[12px] font-sans font-bold uppercase tracking-[0.08em] text-orange block">
                {content.contact.badge}
              </span>
              <h2 className="text-4xl md:text-[48px] font-extrabold text-ink leading-tight tracking-tight">
                {content.contact.heading}
              </h2>
              <p className="text-base sm:text-lg text-ink-mid leading-relaxed">
                {content.contact.subheading}
              </p>

              {/* Direct Info List */}
              <div className="space-y-4 pt-4">
                <div className="flex items-center space-x-3.5 text-ink-mid">
                  <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-orange-light border border-orange/10 text-orange shrink-0">
                    <Mail size={16} />
                  </span>
                  <a
                    href={`mailto:${content.contact.emailValue}`}
                    className="font-sans font-semibold text-ink hover:text-orange transition-colors duration-300"
                  >
                    {content.contact.emailValue}
                  </a>
                </div>
                <div className="flex items-center space-x-3.5 text-ink-mid">
                  <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-orange-light border border-orange/10 text-orange shrink-0">
                    <MapPin size={16} />
                  </span>
                  <span className="font-sans font-semibold text-ink">
                    {content.contact.locationValue}
                  </span>
                </div>
                <div className="flex items-center space-x-3.5 text-ink-mid">
                  {/* Orange availability dot container */}
                  <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-orange-light border border-orange/10 shrink-0">
                    <span className="w-2.5 h-2.5 rounded-full bg-orange animate-warm-pulse" />
                  </span>
                  <span className="font-sans font-semibold text-ink">
                    {content.contact.statusValue}
                  </span>
                </div>
              </div>
            </div>

            {/* Social channels */}
            <div className="mt-12 lg:mt-8 pt-8 lg:pt-0">
              <div className="flex space-x-4">
                {[
                  { name: 'GitHub', icon: <GithubIcon size={20} />, url: 'https://github.com/tegarwisnu' },
                  { name: 'LinkedIn', icon: <LinkedinIcon size={20} />, url: 'https://linkedin.com/in/tegarwisnu' },
                  { name: 'Dribbble', icon: <DribbbleIcon size={20} />, url: 'https://dribbble.com/danuartha-flo#' },
                ].map((social) => (
                  <m.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -4, scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-3.5 rounded-full border border-border-warm bg-surface text-ink-light hover:text-ink hover:border-ink hover:shadow-xs transition-all duration-300"
                  >
                    {social.icon}
                  </m.a>
                ))}
              </div>
            </div>
          </m.div>

          {/* Right Column (Form Card — 6-col) */}
          <m.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="p-8 md:p-10 rounded-3xl bg-surface shadow-sm border border-border-warm relative overflow-hidden">

              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <m.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="space-y-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {/* Name input */}
                    <div className="flex flex-col space-y-2 text-left">
                      <label htmlFor="name" className="text-xs font-mono text-ink-light uppercase tracking-wider">
                        {content.contact.formNameLabel}
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Nama kamu"
                        className="px-4 py-3.5 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[15px] placeholder:text-ink-light/50 focus:outline-none focus:border-orange focus:ring-4 focus:ring-orange/10 transition-all duration-300 w-full"
                      />
                    </div>

                    {/* Email input */}
                    <div className="flex flex-col space-y-2 text-left">
                      <label htmlFor="email" className="text-xs font-mono text-ink-light uppercase tracking-wider">
                        {content.contact.formEmailLabel}
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="email@example.com"
                        className="px-4 py-3.5 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[15px] placeholder:text-ink-light/50 focus:outline-none focus:border-orange focus:ring-4 focus:ring-orange/10 transition-all duration-300 w-full"
                      />
                    </div>

                    {/* Message input */}
                    <div className="flex flex-col space-y-2 text-left">
                      <label htmlFor="message" className="text-xs font-mono text-ink-light uppercase tracking-wider">
                        {content.contact.formMessageLabel}
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows="4"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Ceritakan project-mu..."
                        className="px-4 py-3.5 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[15px] placeholder:text-ink-light/50 focus:outline-none focus:border-orange focus:ring-4 focus:ring-orange/10 transition-all duration-300 w-full resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <m.button
                      type="submit"
                      disabled={isSubmitting}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      className="w-full py-4 rounded-full bg-orange text-white font-sans font-bold flex items-center justify-center space-x-2 hover:bg-orange-hover transition-all duration-300 disabled:opacity-50 shadow-sm"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Mengirim...</span>
                        </>
                      ) : (
                        <span>{content.contact.formSubmitText} →</span>
                      )}
                    </m.button>
                  </m.form>
                ) : (
                  <m.div
                    key="success"
                    className="flex flex-col items-center justify-center py-12 text-center"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                  >
                    <div className="w-16 h-16 rounded-full bg-orange-light border border-orange/30 text-orange flex items-center justify-center mb-6 shadow-xs">
                      <Check size={28} />
                    </div>
                    <h4 className="text-2xl font-extrabold text-ink mb-2">
                      {content.contact.formSuccessTitle}
                    </h4>
                    <p className="text-sm text-ink-mid max-w-xs leading-relaxed">
                      {content.contact.formSuccessDesc}
                    </p>
                    <p className="text-xs text-orange font-bold mt-4 animate-warm-pulse uppercase tracking-wider">
                      {content.contact.preferredMethod === 'whatsapp' 
                        ? '✦ Menghubungkan ke WhatsApp...' 
                        : '✦ Membuka Aplikasi Email...'}
                    </p>
                  </m.div>
                )}
              </AnimatePresence>

            </div>
          </m.div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
