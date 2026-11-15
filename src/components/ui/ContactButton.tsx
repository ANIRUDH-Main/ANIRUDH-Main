import React from 'react';
import { motion } from 'framer-motion';

interface ContactButtonProps {
  label?: string;
  onClick?: () => void;
  href?: string;
  className?: string;
  variant?: 'primary' | 'secondary';
}

export const ContactButton: React.FC<ContactButtonProps> = ({
  label = 'Contact me',
  onClick,
  href = 'mailto:anirudhkumar2004@gmail.com',
  className = '',
  variant = 'primary',
}) => {
  const isPrimary = variant === 'primary';

  const baseStyles = isPrimary
    ? 'bg-[#ededed] text-[#141415] hover:bg-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] border border-white/20'
    : 'bg-[#232325] text-[#ededed] hover:bg-[#2a2a2d] border border-white/[0.08]';

  const content = (
    <motion.button
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`inline-flex items-center justify-center rounded-lg font-medium text-sm sm:text-base px-5 py-2.5 sm:px-6 sm:py-3 transition-colors duration-150 cursor-pointer ${baseStyles} ${className}`}
    >
      <span>{label}</span>
    </motion.button>
  );

  if (href && !onClick) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="inline-block">
        {content}
      </a>
    );
  }

  return content;
};
