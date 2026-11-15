import React from 'react';
import { FadeIn } from '../ui/FadeIn';
import { ProjectCard } from './ProjectCard';
import { PROJECTS_DATA } from '../../data/portfolioData';
import { ArrowUpRight, Github } from 'lucide-react';

export const ProjectsSection: React.FC = () => {
  return (
    <section
      id="projects"
      className="bg-[#141415] text-[#ededed] border-b border-white/[0.08] px-5 sm:px-8 md:px-10 py-20 sm:py-28 relative z-10"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <FadeIn delay={0} y={16} className="mb-14 sm:mb-20">
          <span className="text-xs font-mono uppercase tracking-wider text-[#85858b] block mb-2">
            Selected Work
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[#ededed]">
            Featured projects
          </h2>
          <p className="mt-2 text-base text-[#a1a1a6] max-w-xl">
            Production full-stack platforms, hardware telemetry systems, and machine learning pipelines.
          </p>
        </FadeIn>

        {/* Sticky Stacking Project Cards Container */}
        <div className="relative flex flex-col gap-10 sm:gap-14">
          {PROJECTS_DATA.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              totalCards={PROJECTS_DATA.length}
            />
          ))}
        </div>

        {/* More Projects Banner */}
        <FadeIn delay={0.1} y={16} className="mt-16 sm:mt-24">
          <div className="rounded-xl border border-white/[0.08] bg-[#19191b] p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <span className="text-xs font-mono text-[#85858b] block mb-2">
                05 // Open Source &amp; Research
              </span>
              <h3 className="text-xl sm:text-2xl font-medium text-[#ededed] tracking-tight mb-2">
                More systems in development
              </h3>
              <p className="text-sm text-[#a1a1a6] leading-relaxed">
                Currently exploring autonomous GenAI agent workflows, multi-agent frameworks, and real-time distributed telemetry systems.
              </p>
            </div>

            <div className="flex-shrink-0">
              <a
                href="https://github.com/ANIRUDH-Main"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#232325] hover:bg-[#2b2b2f] border border-white/[0.08] text-sm font-medium text-[#ededed] transition-colors duration-150"
              >
                <Github className="w-4 h-4 text-[#a1a1a6]" />
                <span>Explore all repositories</span>
                <ArrowUpRight className="w-4 h-4 text-[#85858b]" />
              </a>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};
