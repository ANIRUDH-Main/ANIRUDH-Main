import React from 'react';
import { FadeIn } from '../ui/FadeIn';
import { SERVICES_DATA } from '../../data/portfolioData';

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="expertise"
      className="bg-[#141415] text-[#ededed] border-b border-white/[0.08] px-5 sm:px-8 md:px-10 py-20 sm:py-28 relative z-10"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <FadeIn delay={0} y={16} className="mb-12 sm:mb-16">
          <span className="text-xs font-mono uppercase tracking-wider text-[#85858b] block mb-2">
            Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[#ededed]">
            Technical domains
          </h2>
        </FadeIn>

        {/* 5 Service Rows */}
        <div className="flex flex-col divide-y divide-white/[0.08]">
          {SERVICES_DATA.map((item, index) => (
            <FadeIn
              key={item.number}
              delay={index * 0.06}
              y={16}
              className="py-8 sm:py-10 transition-colors duration-150 hover:bg-[#19191b]/50 px-2 sm:px-4 rounded-lg"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 md:gap-10">
                {/* Number on left */}
                <div className="flex-shrink-0 pt-0.5">
                  <span className="font-mono text-sm sm:text-base text-[#85858b] select-none">
                    {item.number} //
                  </span>
                </div>

                {/* Name, Description, and Tags */}
                <div className="flex-1 flex flex-col">
                  <h3 className="font-medium text-lg sm:text-xl text-[#ededed] mb-2 tracking-tight">
                    {item.name}
                  </h3>
                  <p className="text-sm text-[#a1a1a6] leading-relaxed max-w-4xl mb-4">
                    {item.description}
                  </p>
                  {/* Badges */}
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 bg-[#232325] border border-white/[0.06] rounded text-xs font-mono text-[#a1a1a6]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};
