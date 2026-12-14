import { motion } from 'framer-motion';
import { ExternalLink, ScanLine } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { useContent } from '../context/contentStore';
import { ViewfinderBrackets, Crosshair } from './ViewfinderBrackets';

const ProjectPreview = ({ project }) => {
  if (project.image) {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border bg-bg">
        <img
          src={project.image}
          alt={project.imageAlt || `Pratinjau ${project.title}`}
          loading="lazy"
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-base"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 border border-transparent group-hover:border-line-light/20 transition-colors duration-base"
        />
      </div>
    );
  }

  // Monochrome AR viewfinder wireframe preview when screenshot is not yet added
  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border bg-bg grayscale group-hover:grayscale-0 transition-all duration-base flex flex-col items-center justify-center p-4">
      <div aria-hidden="true" className="absolute inset-0 bg-industrial-grid opacity-35 pointer-events-none" />
      <Crosshair
        size={22}
        className="text-text-muted group-hover:text-line-light group-hover:scale-110 transition-all duration-base mb-2.5"
      />
      <div className="relative z-10 flex flex-col items-center text-center gap-1">
        <span className="font-mono text-[10px] uppercase tracking-widest text-text-secondary">
          {project.comingSoon
            ? 'COMING SOON // PREVIEW BELUM TERSEDIA'
            : `[ISI: Screenshot ${project.title}]`}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
          {project.spec.tracking}
        </span>
      </div>
      <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between font-mono text-[9px] uppercase tracking-widest text-text-muted">
        <span>{project.code}</span>
        <span className="inline-flex items-center gap-1">
          <ScanLine size={10} aria-hidden="true" />
          VIEWFINDER
        </span>
      </div>
    </div>
  );
};

const SpecRow = ({ label, value }) => (
  <div className="grid grid-cols-12 border-b border-border last:border-b-0">
    <dt className="col-span-4 px-3 py-2 font-mono text-[10px] uppercase tracking-widest text-text-muted bg-bg/60 border-r border-border">
      {label}
    </dt>
    <dd className="col-span-8 px-3 py-2 font-mono text-[11px] text-text-primary leading-snug">
      {value}
    </dd>
  </div>
);

const Projects = () => {
  const { content } = useContent();
  const { projects } = content;

  return (
    <section
      id="proyek"
      className="relative py-20 sm:py-28 bg-bg border-b border-border"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 mb-10 border-b border-border">
          <div>
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="font-mono text-xs uppercase tracking-widest text-text-muted">
                {projects.sectionNumber}
              </span>
              <span className="w-4 h-px bg-border" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-widest text-text-secondary">
                {projects.badge}
              </span>
            </div>
            <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-text-primary tracking-tight">
              {projects.heading}
            </h2>
          </div>
          <p className="font-mono text-xs uppercase tracking-widest text-text-secondary max-w-sm">
            {projects.subheading}
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.list.map((project, idx) => (
            <motion.article
              key={project.id}
              id={project.isFirstDemo ? 'demo-pertama' : undefined}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.22, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="group relative border border-border bg-surface flex flex-col justify-between transition-colors duration-fast hover:border-text-muted"
            >
              {/* Viewfinder corner brackets that lock on hover */}
              <ViewfinderBrackets size="md" lockOnHover />

              <div>
                {/* Preview Media */}
                <ProjectPreview project={project} />

                {/* Card Header */}
                <div className="p-5 sm:p-6 border-b border-border">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
                      {project.code}
                    </span>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {project.badges.map((badge) => (
                        <span
                          key={badge}
                          className="px-2 py-0.5 border border-border bg-bg font-mono text-[10px] uppercase tracking-widest text-text-secondary rounded-xs"
                        >
                          {badge}
                        </span>
                      ))}
                      {project.comingSoon && (
                        <span className="px-2 py-0.5 border border-line-light text-text-primary font-mono text-[10px] uppercase tracking-widest rounded-xs">
                          COMING SOON
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="font-sans font-extrabold text-xl sm:text-2xl text-text-primary tracking-tight">
                    {project.title}
                  </h3>
                  {project.subtitle && (
                    <p className="font-mono text-xs uppercase tracking-widest text-text-secondary mt-1">
                      {project.subtitle}
                    </p>
                  )}
                </div>

                {/* Spec Sheet */}
                <dl className="border-b border-border">
                  <SpecRow label="PLATFORM" value={project.spec.platform} />
                  <SpecRow label="ENGINE" value={project.spec.engine} />
                  <SpecRow label="TRACKING" value={project.spec.tracking} />
                  <SpecRow label="STATUS" value={project.spec.status} />
                </dl>

                {/* Masalah -> Solusi -> Hasil / Konsep */}
                <div className="p-5 sm:p-6 space-y-4 text-sm leading-relaxed">
                  {project.problem && (
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted block mb-1">
                        Masalah
                      </span>
                      <p className="text-text-secondary">{project.problem}</p>
                    </div>
                  )}

                  {project.solution && (
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted block mb-1">
                        Solusi
                      </span>
                      <p className="text-text-primary">{project.solution}</p>
                    </div>
                  )}

                  {project.technicalDetail && (
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted block mb-1">
                        Detail Teknis
                      </span>
                      <p className="text-text-secondary">{project.technicalDetail}</p>
                    </div>
                  )}

                  {project.result && (
                    <div className="pt-2 border-t border-border">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted block mb-1">
                        {project.resultLabel || 'Hasil'}
                      </span>
                      <p className="text-text-primary font-medium">{project.result}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Footer */}
              <div className="px-5 sm:px-6 py-4 border-t border-border bg-bg/40 flex flex-wrap items-center gap-3">
                {project.comingSoon ? (
                  <span className="font-mono text-[11px] uppercase tracking-widest text-text-muted">
                    COMING SOON — PROYEK DALAM PENGEMBANGAN
                  </span>
                ) : (
                  <>
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 border border-line-light text-text-primary font-mono text-xs uppercase tracking-widest rounded-sm hover:bg-text-primary hover:text-bg transition-colors duration-fast"
                      >
                        <span>Coba Demo</span>
                        <ExternalLink size={13} aria-hidden="true" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 border border-border text-text-primary font-mono text-xs uppercase tracking-widest rounded-sm hover:border-line-light hover:bg-text-primary hover:text-bg transition-colors duration-fast"
                      >
                        <GithubIcon size={13} />
                        <span>Kode</span>
                      </a>
                    )}
                  </>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
