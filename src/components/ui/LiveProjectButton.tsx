import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

interface LiveProjectButtonProps {
  label?: string;
  href?: string;
  onClick?: () => void;
  className?: string;
}

export const LiveProjectButton: React.FC<LiveProjectButtonProps> = ({
  label = 'View project',
  href,
  onClick,
  className = '',
}) => {
  const content = (
    <motion.button
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#232325] text-[#ededed] font-medium text-xs sm:text-sm px-3.5 py-1.5 transition-colors duration-150 hover:bg-[#2b2b2f] hover:border-white/20 cursor-pointer ${className}`}
    >
      <span>{label}</span>
      <ArrowUpRight className="w-3.5 h-3.5 text-[#a1a1a6]" />
    </motion.button>
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="inline-block">
        {content}
      </a>
    );
  }

  return content;
};
