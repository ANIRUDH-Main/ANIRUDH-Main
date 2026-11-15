import React from 'react';
import { motion } from 'framer-motion';
import { Magnet } from '../ui/Magnet';
import { ContactButton } from '../ui/ContactButton';
import avatarSerious from '../../assets/anirudh_avatar_serious.png';
import { ArrowUpRight, Github, FileText } from 'lucide-react';
import StaggeredMenu, { StaggeredMenuItem, StaggeredMenuSocialItem } from '../ui/StaggeredMenu';

interface HeroSectionProps {
  onContactClick?: () => void;
}

const mobileMenuItems: StaggeredMenuItem[] = [
  { label: 'About', ariaLabel: 'About Anirudh', link: '#about' },
  { label: 'Expertise', ariaLabel: 'Technical domains and capabilities', link: '#expertise' },
  { label: 'Projects', ariaLabel: 'Featured production projects', link: '#projects' },
  { label: 'Credentials', ariaLabel: 'Certifications and education', link: '#credentials' },
  {
    label: 'Resume',
    ariaLabel: 'Google Drive resume',
    link: 'https://drive.google.com/file/d/1pgNGEf88sqcnuLtn9Z3pZujtacmjjKC-',
  },
];

const mobileSocialItems: StaggeredMenuSocialItem[] = [
  { label: 'GitHub', link: 'https://github.com/ANIRUDH-Main' },
  { label: 'LinkedIn', link: 'https://linkedin.com/in/anirudh-chaurasia' },
  { label: 'Email', link: 'mailto:anirudhkumar2004@gmail.com' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onContactClick }) => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const targetId = href.substring(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
        window.history.pushState(null, '', href);
      }
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-between bg-[#141415] text-[#ededed] overflow-x-clip">
      {/* 1. Mobile Menu */}
      <div className="md:hidden">
        <StaggeredMenu
          isFixed
          position="right"
          items={mobileMenuItems}
          socialItems={mobileSocialItems}
          menuButtonColor="#ededed"
          openMenuButtonColor="#ededed"
        />
      </div>

      {/* 2. Desktop Navigation Header */}
      <header className="w-full border-b border-white/[0.08] relative z-20">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 md:px-10 h-16 sm:h-20 flex items-center justify-between">
          <a
            href="#"
            className="flex items-center gap-2 text-sm font-medium tracking-tight text-[#ededed] hover:text-white transition-colors"
          >
            <span className="font-mono text-xs text-[#85858b]">AC //</span>
            <span>Anirudh Chaurasia</span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm text-[#a1a1a6]">
            <a
              href="#about"
              onClick={(e) => handleNavClick(e, '#about')}
              className="hover:text-[#ededed] transition-colors duration-150"
            >
              About
            </a>
            <a
              href="#expertise"
              onClick={(e) => handleNavClick(e, '#expertise')}
              className="hover:text-[#ededed] transition-colors duration-150"
            >
              Expertise
            </a>
            <a
              href="#projects"
              onClick={(e) => handleNavClick(e, '#projects')}
              className="hover:text-[#ededed] transition-colors duration-150"
            >
              Projects
            </a>
            <a
              href="#credentials"
              onClick={(e) => handleNavClick(e, '#credentials')}
              className="hover:text-[#ededed] transition-colors duration-150"
            >
              Credentials
            </a>
            <a
              href="https://drive.google.com/file/d/1pgNGEf88sqcnuLtn9Z3pZujtacmjjKC-"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#ededed] hover:text-white transition-colors duration-150"
            >
              <span>Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#85858b]" />
            </a>
          </nav>
        </div>
      </header>

      {/* 3. Hero Content - Balanced Two-Column Split */}
      <div className="flex-1 max-w-[1400px] w-full mx-auto px-5 sm:px-8 md:px-10 py-12 md:py-16 flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
        {/* Left Column: Text & Primary Actions */}
        <div className="flex-1 flex flex-col items-start max-w-3xl">
          {/* Status Badge (Signature detail: calm, steady status dot) */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#19191b] border border-white/[0.08] text-xs font-mono text-[#a1a1a6] mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[#4cc38a]" />
            <span>Available for engineering &amp; AI roles</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium tracking-tight text-[#ededed] leading-[1.08] mb-4"
          >
            Building production systems with full-stack and AI craft
          </motion.h1>

          {/* Subhead / Value Proposition */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="text-base sm:text-lg text-[#a1a1a6] leading-relaxed max-w-2xl mb-8"
          >
            MCA candidate at VIPS (GGSIPU) engineering scalable platforms - from commercial real-time booking engines on Supabase to multimodal GenAI pipelines, ML ensembles, and IoT occupancy systems.
          </motion.p>

          {/* Action Row */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-3"
          >
            <ContactButton label="Get in touch" onClick={onContactClick} />
            <a
              href="https://drive.google.com/file/d/1pgNGEf88sqcnuLtn9Z3pZujtacmjjKC-"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#19191b] hover:bg-[#232325] hover:border-white/20 text-[#ededed] text-sm px-4 py-2.5 transition-colors duration-150 cursor-pointer"
            >
              <FileText className="w-4 h-4 text-[#a1a1a6]" />
              <span>Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#85858b]" />
            </a>
            <a
              href="https://github.com/ANIRUDH-Main"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#19191b] hover:bg-[#232325] hover:border-white/20 text-[#ededed] text-sm px-4 py-2.5 transition-colors duration-150 cursor-pointer"
            >
              <Github className="w-4 h-4 text-[#a1a1a6]" />
              <span>GitHub</span>
            </a>
          </motion.div>
        </div>

        {/* Right Column: 3D Avatar (Preserved per user requirement) */}
        <div className="flex-1 flex items-center justify-center relative w-full max-w-sm sm:max-w-md lg:max-w-lg">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <Magnet
              padding={100}
              strength={2}
              activeTransition="transform 0.2s ease-out"
              inactiveTransition="transform 0.4s ease-in-out"
            >
              <div className="relative w-[260px] sm:w-[300px] md:w-[360px] lg:w-[420px] xl:w-[460px] flex items-center justify-center">
                <img
                  src={avatarSerious}
                  alt="Anirudh Chaurasia avatar"
                  className="w-full h-auto object-contain select-none pointer-events-none drop-shadow-2xl"
                  draggable={false}
                />
              </div>
            </Magnet>
          </motion.div>
        </div>
      </div>

      {/* 4. Bottom Metric Row */}
      <div className="w-full border-t border-white/[0.08] bg-[#0f0f10]/60 relative z-10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 md:px-10 py-4 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono">
          <div>
            <span className="text-[#85858b] block mb-0.5">Focus</span>
            <span className="text-[#ededed]">Full-Stack &amp; AI</span>
          </div>
          <div>
            <span className="text-[#85858b] block mb-0.5">Production</span>
            <span className="text-[#ededed] tabular-nums">4 Deployed Projects</span>
          </div>
          <div>
            <span className="text-[#85858b] block mb-0.5">Certifications</span>
            <span className="text-[#ededed] tabular-nums">4 AWS &amp; Google Cloud</span>
          </div>
          <div>
            <span className="text-[#85858b] block mb-0.5">Location</span>
            <span className="text-[#ededed]">New Delhi, India</span>
          </div>
        </div>
      </div>
    </section>
  );
};
