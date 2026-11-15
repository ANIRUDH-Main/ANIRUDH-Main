import React from 'react';
import { TechCardItem } from '../../data/portfolioData';
import {
  Boxes,
  Workflow,
  Cloud,
  FileCode,
  Database,
  Terminal,
  Sparkles,
  Bot,
  Server,
  Layers,
  Cpu,
  Brain,
} from 'lucide-react';

interface TechStackCardProps {
  tech: TechCardItem;
}

const iconMap: Record<string, React.ReactNode> = {
  Atom: <Boxes className="w-5 h-5 text-[#a1a1a6]" />,
  Workflow: <Workflow className="w-5 h-5 text-[#a1a1a6]" />,
  Cloud: <Cloud className="w-5 h-5 text-[#a1a1a6]" />,
  FileCode: <FileCode className="w-5 h-5 text-[#a1a1a6]" />,
  Database: <Database className="w-5 h-5 text-[#a1a1a6]" />,
  Terminal: <Terminal className="w-5 h-5 text-[#a1a1a6]" />,
  Sparkles: <Sparkles className="w-5 h-5 text-[#a1a1a6]" />,
  Bot: <Bot className="w-5 h-5 text-[#a1a1a6]" />,
  Server: <Server className="w-5 h-5 text-[#a1a1a6]" />,
  Layers: <Layers className="w-5 h-5 text-[#a1a1a6]" />,
  Cpu: <Cpu className="w-5 h-5 text-[#a1a1a6]" />,
  Brain: <Brain className="w-5 h-5 text-[#a1a1a6]" />,
};

export const TechStackCard: React.FC<TechStackCardProps> = ({ tech }) => {
  const icon = iconMap[tech.icon] || <Boxes className="w-5 h-5 text-[#a1a1a6]" />;

  return (
    <div className="w-[300px] sm:w-[340px] h-[170px] sm:h-[190px] flex-shrink-0 rounded-xl p-5 bg-[#19191b] border border-white/[0.08] hover:border-white/20 hover:bg-[#1d1d20] transition-colors duration-150 select-none flex flex-col justify-between">
      {/* Top Header: Category & Icon */}
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-mono text-[#85858b]">
          {tech.category}
        </span>
        <div className="p-1.5 rounded-md bg-[#232325] border border-white/[0.06]">
          {icon}
        </div>
      </div>

      {/* Center: Tech Name & Tagline */}
      <div className="my-auto py-1">
        <h3 className="font-medium text-lg sm:text-xl text-[#ededed] tracking-tight">
          {tech.name}
        </h3>
        <p className="mt-1 text-xs text-[#a1a1a6] line-clamp-2 leading-relaxed">
          {tech.tagline}
        </p>
      </div>

      {/* Bottom Footer: Highlight Badge */}
      <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono">
        <span className="text-[#a1a1a6] px-2 py-0.5 rounded bg-[#232325] border border-white/[0.06]">
          {tech.highlight}
        </span>
        <span className="text-[#85858b]">
          Production
        </span>
      </div>
    </div>
  );
};
