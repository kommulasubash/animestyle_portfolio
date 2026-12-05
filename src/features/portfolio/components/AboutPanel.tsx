'use client'

import { useUIState } from '@/stores/ui/useUIState'
import { ABOUT_DATA } from '@/features/portfolio/data/hallOfOrigins'
import { PortfolioModal, SectionHeading } from './PortfolioModal'


export function AboutPanel() {
  const activePanel = useUIState((s) => s.activePanelType)
  const isVisible = activePanel === 'about'

  return (
    <PortfolioModal
      isOpen={isVisible}
      title={ABOUT_DATA.headline}
      subtitle={ABOUT_DATA.subheadline}
      icon="👤"
    >
      <div className="space-y-6">
        {/* Philosophy Pull Quote */}
        <div className="border-l-2 border-[#FFB300] pl-5 py-2">
          <p className="text-lg font-display italic text-[#FFB300]/90 leading-relaxed">
            "{ABOUT_DATA.philosophy}"
          </p>
        </div>

        <SectionHeading>INTRODUCTION</SectionHeading>

        <p className="text-sm font-mono text-[#FFB300] uppercase tracking-wider">
          {ABOUT_DATA.openingLine}
        </p>

        <div className="space-y-4">
          {ABOUT_DATA.paragraphs.map((para, i) => (
            <p key={i} className="text-sm text-slate-300 leading-7">
              {para}
            </p>
          ))}
        </div>

        <SectionHeading>AT A GLANCE</SectionHeading>

        {/* Stat Row */}
        <div className="grid grid-cols-3 gap-4 pt-2">
          {[
            { label: 'Years Coding', value: '5+' },
            { label: 'Projects Shipped', value: '12+' },
            { label: 'Graduating', value: '2026' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-black/20 border border-white/5 rounded-xl p-4 text-center shadow-inner"
            >
              <div className="text-3xl font-display text-[#FFB300]">{stat.value}</div>
              <div className="text-[10px] text-white/50 mt-1 tracking-widest uppercase">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </PortfolioModal>
  )
}
