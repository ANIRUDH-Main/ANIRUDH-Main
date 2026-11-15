import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { LiveProjectButton } from '../ui/LiveProjectButton';
import { ProjectItem } from '../../data/portfolioData';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  totalCards: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, totalCards }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const targetScale = 1 - (totalCards - 1 - index) * 0.02;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div
      ref={containerRef}
      className="min-h-[640px] md:min-h-0 flex items-start justify-center sticky top-24 md:top-28"
      style={{
        top: `calc(5rem + ${index * 24}px)`,
        zIndex: index + 1,
      }}
    >
      <motion.div
        style={{
          scale,
          transformOrigin: 'top center',
        }}
        className="w-full max-w-[1400px] rounded-2xl border border-white/[0.08] bg-[#19191b] p-6 sm:p-8 flex flex-col justify-between shadow-2xl"
      >
        {/* Top Row: Number, category, project name, and action button */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 gap-4 border-b border-white/[0.08]">
          <div className="flex items-center gap-4 sm:gap-6">
            <span className="font-mono text-2xl sm:text-3xl text-[#85858b] select-none tabular-nums">
              {project.number}
            </span>
            <div className="flex flex-col">
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <span className="text-xs font-mono text-[#85858b]">
                  {project.category}
                </span>
                {project.id === 'thc-platform' && (
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#4cc38a]/10 border border-[#4cc38a]/20 text-[#4cc38a] text-[11px] font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4cc38a]" />
                    <span>Live client system</span>
                  </span>
                )}
                {project.id === 'smart-parking' && (
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 text-amber-300 text-[11px] font-mono">
                    <span>Award · 2nd Place</span>
                  </span>
                )}
                {project.id === 'stock-intelligence' && (
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#232325] border border-white/[0.08] text-[#a1a1a6] text-[11px] font-mono">
                    <span>ML ensemble</span>
                  </span>
                )}
              </div>
              <h3 className="font-medium text-xl sm:text-2xl text-[#ededed] tracking-tight">
                {project.name}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <LiveProjectButton
              href={project.liveUrl || project.githubUrl}
              label={
                project.id === 'thc-platform'
                  ? 'Live platform'
                  : project.id === 'smart-parking'
                  ? 'System overview'
                  : project.id === 'stock-intelligence'
                  ? 'Source code'
                  : project.liveUrl?.includes('github') || project.githubUrl
                  ? 'Source code'
                  : 'Live project'
              }
            />
          </div>
        </div>

        {/* Middle Row: Description & Metrics */}
        <div className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 text-sm">
          <p className="max-w-4xl text-sm text-[#a1a1a6] leading-relaxed">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-1.5 flex-shrink-0">
            {project.metrics.map((m) => (
              <span
                key={m}
                className="px-2.5 py-0.5 rounded bg-[#232325] border border-white/[0.06] text-[#a1a1a6] text-xs font-mono"
              >
                {m}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Row: Visual Previews or Architecture Breakdown */}
        {project.images ? (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 pt-2">
            {/* Left Column (5 of 12 cols) */}
            <div className="md:col-span-5 flex flex-col gap-3 sm:gap-4">
              <div className="w-full h-[140px] sm:h-[180px] rounded-lg overflow-hidden bg-[#141415] border border-white/[0.06]">
                <img
                  src={project.images.col1Top}
                  alt={`${project.name} primary preview`}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="w-full h-[180px] sm:h-[220px] rounded-lg overflow-hidden bg-[#141415] border border-white/[0.06]">
                <img
                  src={project.images.col1Bottom}
                  alt={`${project.name} secondary preview`}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right Column (7 of 12 cols) */}
            <div className="md:col-span-7">
              <div className="w-full h-[280px] sm:h-[340px] md:h-full min-h-[280px] md:min-h-[416px] rounded-lg overflow-hidden bg-[#141415] border border-white/[0.06]">
                <img
                  src={project.images.col2}
                  alt={`${project.name} detailed interface preview`}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        ) : (
          /* Technical Architecture Deep Dive */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-2">
            {/* Bullet Points Container (8 of 12 cols) */}
            <div className="lg:col-span-8 flex flex-col justify-between gap-3">
              {project.bullets?.map((bullet, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-lg bg-[#232325] border border-white/[0.06] flex items-start gap-3.5"
                >
                  <div className="flex-shrink-0 mt-0.5 w-6 h-6 rounded bg-[#19191b] border border-white/[0.06] flex items-center justify-center text-[#85858b] text-xs font-mono">
                    0{idx + 1}
                  </div>
                  <p className="text-sm text-[#ededed] leading-relaxed">
                    {bullet}
                  </p>
                </div>
              ))}
            </div>

            {/* Pipeline Architecture Spec Card (4 of 12 cols) */}
            <div className="lg:col-span-4 rounded-lg bg-[#232325] border border-white/[0.06] p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/[0.06]">
                  <span className="text-xs font-mono uppercase tracking-wider text-[#85858b]">
                    Architecture
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[#19191b] border border-white/[0.06] text-[#a1a1a6] text-[10px] font-mono">
                    5-Stage Pipeline
                  </span>
                </div>

                <div className="space-y-2.5 text-xs">
                  <div>
                    <span className="text-[#85858b] block font-mono text-[10px] uppercase mb-0.5">
                      1. Ingestion
                    </span>
                    <p className="text-[#ededed] leading-snug">
                      Reddit API (PRAW) scraping 20+ financial subreddits for live ticker discussions.
                    </p>
                  </div>

                  <div>
                    <span className="text-[#85858b] block font-mono text-[10px] uppercase mb-0.5">
                      2. Sentiment &amp; NER
                    </span>
                    <p className="text-[#ededed] leading-snug">
                      VADER sentiment analyzer and spaCy entity recognizer filtering ticker mentions.
                    </p>
                  </div>

                  <div>
                    <span className="text-[#85858b] block font-mono text-[10px] uppercase mb-0.5">
                      3. Ensemble Forecasting
                    </span>
                    <p className="text-[#ededed] leading-snug">
                      XGBoost, Random Forest, Gradient Boosting, Ridge, and SVR regressors.
                    </p>
                  </div>

                  <div>
                    <span className="text-[#85858b] block font-mono text-[10px] uppercase mb-0.5">
                      4. Narrative Synthesis
                    </span>
                    <p className="text-[#ededed] leading-snug">
                      CrewAI + Ollama agent synthesis cached into decoupled pre-generated JSON.
                    </p>
                  </div>
                </div>
              </div>

              {/* Technologies Stack */}
              <div className="mt-4 pt-3 border-t border-white/[0.06]">
                <span className="text-[#85858b] block font-mono text-[10px] uppercase mb-1.5">
                  Stack &amp; Frameworks
                </span>
                <div className="flex flex-wrap gap-1">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded bg-[#19191b] border border-white/[0.06] text-[#a1a1a6] text-[10px] font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
};
