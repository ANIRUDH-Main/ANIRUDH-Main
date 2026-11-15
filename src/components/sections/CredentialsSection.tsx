import React from 'react';
import { FadeIn } from '../ui/FadeIn';
import { CERTIFICATIONS, EDUCATION, LEADERSHIP } from '../../data/portfolioData';
import { Award, GraduationCap, Users, Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';
import { ContactButton } from '../ui/ContactButton';

interface CredentialsSectionProps {
  onContactClick?: () => void;
}

export const CredentialsSection: React.FC<CredentialsSectionProps> = ({ onContactClick }) => {
  return (
    <section
      id="credentials"
      className="bg-[#141415] text-[#ededed] px-5 sm:px-8 md:px-10 py-20 sm:py-28 relative z-20"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <FadeIn delay={0} y={16} className="mb-14 sm:mb-20">
          <span className="text-xs font-mono uppercase tracking-wider text-[#85858b] block mb-2">
            Verification &amp; Community
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[#ededed]">
            Credentials &amp; background
          </h2>
          <p className="mt-2 text-base text-[#a1a1a6] max-w-2xl">
            Industry certifications, academic coursework, and community leadership.
          </p>
        </FadeIn>

        {/* 3 Column Grid: Certifications, Education, Leadership */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 mb-20">
          {/* 1. Certifications */}
          <FadeIn delay={0.1} y={16} className="flex flex-col">
            <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-white/[0.08]">
              <Award className="w-5 h-5 text-[#a1a1a6]" />
              <h3 className="font-medium text-lg text-[#ededed] tracking-tight">
                Certifications
              </h3>
            </div>
            <div className="space-y-3.5">
              {CERTIFICATIONS.map((cert) => {
                const CardWrapper = cert.credlyUrl ? 'a' : 'div';
                const wrapperProps = cert.credlyUrl
                  ? {
                      href: cert.credlyUrl,
                      target: '_blank',
                      rel: 'noopener noreferrer',
                      className:
                        'block p-4 sm:p-5 rounded-xl bg-[#19191b] border border-white/[0.08] hover:border-white/20 transition-colors duration-150 group cursor-pointer',
                    }
                  : {
                      className:
                        'block p-4 sm:p-5 rounded-xl bg-[#19191b] border border-white/[0.08]',
                    };

                return (
                  <CardWrapper key={cert.title} {...(wrapperProps as any)}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-[#232325] border border-white/[0.06] text-[#a1a1a6]">
                        {cert.badge}
                      </span>
                      <div className="flex items-center gap-1 text-xs text-[#85858b] font-mono">
                        <span>{cert.date}</span>
                        {cert.credlyUrl && (
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#85858b] group-hover:text-[#ededed] transition-colors" />
                        )}
                      </div>
                    </div>
                    <h4 className="font-medium text-sm sm:text-base text-[#ededed] mb-1 leading-snug">
                      {cert.title}
                    </h4>
                    <p className="text-xs text-[#a1a1a6] leading-relaxed">
                      {cert.description}
                    </p>
                  </CardWrapper>
                );
              })}

              {/* Explore more button */}
              <a
                href="https://www.credly.com/users/anirudh-chaurasia.8ea20f75/badges/credly"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 rounded-xl bg-[#19191b] border border-white/[0.08] hover:border-white/20 hover:bg-[#232325] text-xs font-mono text-[#a1a1a6] hover:text-[#ededed] transition-colors duration-150 group cursor-pointer"
              >
                <span>Explore more badges on Credly</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#85858b] group-hover:text-[#ededed] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>
            </div>
          </FadeIn>

          {/* 2. Education */}
          <FadeIn delay={0.15} y={16} className="flex flex-col">
            <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-white/[0.08]">
              <GraduationCap className="w-5 h-5 text-[#a1a1a6]" />
              <h3 className="font-medium text-lg text-[#ededed] tracking-tight">
                Education
              </h3>
            </div>
            <div className="space-y-3.5">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.degree}
                  className="p-4 sm:p-5 rounded-xl bg-[#19191b] border border-white/[0.08]"
                >
                  <span className="text-xs text-[#85858b] font-mono block mb-1.5">
                    {edu.timeline}
                  </span>
                  <h4 className="font-medium text-sm sm:text-base text-[#ededed] mb-1 leading-snug">
                    {edu.degree}
                  </h4>
                  <p className="text-xs text-[#a1a1a6] mb-2">{edu.institution}</p>
                  <p className="text-xs text-[#85858b] leading-relaxed">
                    <span className="text-[#a1a1a6] font-medium">Coursework:</span>{' '}
                    {edu.coursework}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* 3. Leadership & Community */}
          <FadeIn delay={0.2} y={16} className="flex flex-col">
            <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-white/[0.08]">
              <Users className="w-5 h-5 text-[#a1a1a6]" />
              <h3 className="font-medium text-lg text-[#ededed] tracking-tight">
                Leadership
              </h3>
            </div>
            <div className="space-y-3.5">
              {LEADERSHIP.map((lead) => (
                <div
                  key={lead.role + lead.organization}
                  className="p-4 sm:p-5 rounded-xl bg-[#19191b] border border-white/[0.08]"
                >
                  <span className="text-xs text-[#85858b] font-mono block mb-1.5">
                    {lead.period}
                  </span>
                  <h4 className="font-medium text-sm sm:text-base text-[#ededed] mb-1 leading-snug">
                    {lead.role}
                  </h4>
                  <p className="text-xs text-[#a1a1a6] mb-2">{lead.organization}</p>
                  <p className="text-xs text-[#85858b] leading-relaxed">
                    {lead.description}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>

        {/* Contact Banner */}
        <FadeIn delay={0.2} y={16}>
          <div className="rounded-xl bg-[#19191b] border border-white/[0.08] p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-xs uppercase font-mono tracking-wider text-[#85858b] block mb-1">
                Collaboration &amp; Opportunities
              </span>
              <h3 className="font-medium text-2xl sm:text-3xl text-[#ededed] mb-2 tracking-tight">
                Let&apos;s build together
              </h3>
              <p className="text-sm text-[#a1a1a6] leading-relaxed">
                Available for full-stack engineering, generative AI integration, and technical roles. Open to discussing projects and architecture.
              </p>
            </div>

            <div className="flex-shrink-0">
              <ContactButton label="Get in touch" onClick={onContactClick} />
            </div>
          </div>
        </FadeIn>

        {/* Minimal Footer */}
        <footer className="mt-16 pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#85858b]">
          <div>
            © {new Date().getFullYear()} Anirudh Chaurasia
          </div>
          <div className="flex items-center gap-6">
            <a
              href="https://github.com/ANIRUDH-Main"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#ededed] transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href="https://linkedin.com/in/anirudh-chaurasia"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#ededed] transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>
            <a
              href="mailto:anirudhkumar2004@gmail.com"
              className="inline-flex items-center gap-1.5 hover:text-[#ededed] transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email</span>
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
};
