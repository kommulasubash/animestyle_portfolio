'use client'

import { usePortfolioContent } from '@/features/portfolio/usePortfolioContent'
import { Education } from '@/features/portfolio/types'
import { PortfolioModal, SectionHeading } from './PortfolioModal'
import { useUIState } from '@/stores/ui/useUIState'
import { motion } from 'framer-motion'

export function EducationPanel({ contentId }: { contentId: string }) {
  const activePanel = useUIState((s) => s.activePanelType)
  const isVisible = activePanel === 'education'
  
  const content = usePortfolioContent(contentId)
  if (!content || content.type !== 'education') return null

  const edu = content.data as Education

  return (
    <PortfolioModal
      isOpen={isVisible}
      title={edu.institution}
      subtitle={`${edu.degree} in ${edu.major}`}
      icon="🎓"
    >
      <div className="space-y-8">
        {/* Info Header */}
        <div className="flex flex-wrap gap-4 text-sm font-mono text-[#FFB300]">
          <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-md border border-white/10">
            <span>📅</span> {edu.startDate} — {edu.endDate}
          </div>
          <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-md border border-white/10">
            <span>📍</span> {edu.location}
          </div>
          <div className="flex items-center gap-2 bg-[#FFB300]/20 px-3 py-1.5 rounded-md border border-[#FFB300]/30 text-[#FFB300]">
            <span>🎯</span> GPA: {edu.gpa}
          </div>
        </div>

        {/* Description */}
        <div>
          <SectionHeading>OVERVIEW</SectionHeading>
          <p className="text-sm text-slate-300 leading-7">
            {edu.description}
          </p>
        </div>

        {/* Relevant Coursework */}
        {edu.courses && edu.courses.length > 0 && (
          <div>
            <SectionHeading>RELEVANT COURSEWORK</SectionHeading>
            <div className="flex flex-wrap gap-2">
              {edu.courses.map((course, i) => (
                <motion.span
                  key={course}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  viewport={{ once: true }}
                  className="px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-md text-xs text-white/80 transition-colors"
                >
                  {course}
                </motion.span>
              ))}
            </div>
          </div>
        )}

        {/* Activities & Societies */}
        {edu.activities && edu.activities.length > 0 && (
          <div>
            <SectionHeading>ACTIVITIES & SOCIETIES</SectionHeading>
            <ul className="list-disc list-inside space-y-2 text-sm text-slate-300">
              {edu.activities.map((activity, i) => (
                <li key={i}>{activity}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </PortfolioModal>
  )
}
