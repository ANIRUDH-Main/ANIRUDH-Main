import React from 'react';
import { FadeIn } from '../ui/FadeIn';
import { ContactButton } from '../ui/ContactButton';
import { Code2, Cpu, Sparkles, Users } from 'lucide-react';

interface AboutSectionProps {
  onContactClick?: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onContactClick }) => {
  const highlights = [
    {
      icon: <Code2 className="w-5 h-5 text-[#a1a1a6]" />,
      title: 'Full-Stack Architecture',
      description: 'Building production platforms with React 19, TypeScript, and Supabase featuring granular Row Level Security and real-time syncing.',
    },
    {
      icon: <Sparkles className="w-5 h-5 text-[#a1a1a6]" />,
      title: 'Cloud & Generative AI',
      description: 'Certified across AWS and Google Cloud in cloud architecture, prompt design, Vertex AI, Gemini API integration, and containerized Cloud Run deployments.',
    },
    {
      icon: <Cpu className="w-5 h-5 text-[#a1a1a6]" />,
      title: 'Data & Telemetry Systems',
      description: '2nd Place award winner at TechFusion for embedded IoT sensor arrays and real-time classification with sub-50ms latency.',
    },
    {
      icon: <Users className="w-5 h-5 text-[#a1a1a6]" />,
      title: 'Community Leadership',
      description: 'Google Developer Groups (GDG) New Delhi core team member organizing DevFest 2026 for the regional developer ecosystem.',
    },
  ];

  return (
    <section
      id="about"
      className="bg-[#141415] border-b border-white/[0.08] px-5 sm:px-8 md:px-10 py-20 sm:py-28 relative z-10"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <FadeIn delay={0} y={16} className="mb-12 sm:mb-16">
          <span className="text-xs font-mono uppercase tracking-wider text-[#85858b] block mb-2">
            Background &amp; Focus
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[#ededed]">
            About
          </h2>
        </FadeIn>

        {/* Narrative Biography */}
        <FadeIn delay={0.1} y={16} className="max-w-4xl mb-16">
          <p className="text-lg sm:text-xl text-[#ededed] leading-relaxed font-normal mb-4">
            I am a Master of Computer Applications (MCA) candidate at VIPS (GGSIPU) building production-grade software across full-stack applications, data pipelines, and machine learning interfaces.
          </p>
          <p className="text-base text-[#a1a1a6] leading-relaxed">
            With 4 deployed projects - including a live commercial booking and operations engine on Supabase - and 4 certifications across AWS and Google Cloud in cloud and AI architecture, I focus on building reliable software that solves tangible operational problems.
          </p>
        </FadeIn>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12">
          {highlights.map((item, index) => (
            <FadeIn
              key={item.title}
              delay={0.15 + index * 0.05}
              y={16}
              className="p-5 sm:p-6 rounded-xl bg-[#19191b] border border-white/[0.08] hover:border-white/20 transition-colors duration-150 flex flex-col justify-between"
            >
              <div>
                <div className="p-2 w-fit rounded-lg bg-[#232325] border border-white/[0.06] mb-4">
                  {item.icon}
                </div>
                <h3 className="text-base font-medium text-[#ededed] mb-2 tracking-tight">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#a1a1a6] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Action Row */}
        <FadeIn delay={0.3} y={16}>
          <div className="flex items-center gap-4 pt-4">
            <ContactButton label="Get in touch" onClick={onContactClick} />
            <a
              href="#projects"
              className="text-sm text-[#a1a1a6] hover:text-[#ededed] transition-colors"
            >
              View featured work ↓
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};
