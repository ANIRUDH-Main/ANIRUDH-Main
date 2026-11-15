import React from 'react';
import { TECH_STACK_ROW_1, TECH_STACK_ROW_2 } from '../../data/portfolioData';
import { DraggableMarqueeRow } from '../ui/DraggableMarqueeRow';

export const MarqueeSection: React.FC = () => {
  return (
    <section className="bg-[#141415] py-16 sm:py-20 border-b border-white/[0.08] overflow-hidden relative select-none">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 md:px-10 mb-8 sm:mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-[#85858b] block mb-1">
            Stack &amp; Tooling
          </span>
          <h2 className="text-xl sm:text-2xl font-medium tracking-tight text-[#ededed]">
            Technologies in active production
          </h2>
        </div>
        <span className="text-xs font-mono text-[#85858b]">
          Interactive · Drag or scroll
        </span>
      </div>

      <div className="flex flex-col gap-3">
        {/* Row 1: Draggable & auto-drifts right */}
        <DraggableMarqueeRow
          rowId="tech-row-1"
          items={TECH_STACK_ROW_1}
          baseSpeed={0.35}
          scrollMultiplier={0.25}
        />

        {/* Row 2: Draggable & auto-drifts left */}
        <DraggableMarqueeRow
          rowId="tech-row-2"
          items={TECH_STACK_ROW_2}
          baseSpeed={-0.35}
          scrollMultiplier={-0.25}
        />
      </div>
    </section>
  );
};
