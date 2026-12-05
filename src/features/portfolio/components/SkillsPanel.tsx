'use client'

import { usePortfolioContent } from '@/features/portfolio/usePortfolioContent'
import { SkillCategory, Skill } from '@/features/portfolio/types'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { PortfolioModal, SectionHeading } from './PortfolioModal'
import { useUIState } from '@/stores/ui/useUIState'


const LEVEL_LABELS: Record<number, string> = {
  1: 'Beginner', 2: 'Familiar', 3: 'Proficient', 4: 'Advanced', 5: 'Expert',
}

const CATEGORY_COLORS: Record<string, string> = {
  frontend: '#FFB300',
  backend:  '#34D399',
  ai:       '#A78BFA',
  devops:   '#FBBF24',
  mobile:   '#F87171',
}

function SkillRow({ skill, categoryId }: { skill: Skill; categoryId: string }) {
  const [width, setWidth] = useState(0)
  const color = CATEGORY_COLORS[categoryId] ?? '#FFB300'

  useEffect(() => {
    const timer = setTimeout(() => setWidth(skill.level * 20), 200)
    return () => clearTimeout(timer)
  }, [skill.level])

  return (
    <motion.div 
      className="group py-2"
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
    >
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-sm font-medium text-slate-200">{skill.name}</span>
        <span className="text-[10px] text-white/40 font-mono uppercase tracking-widest">
          {LEVEL_LABELS[skill.level]}
        </span>
      </div>
      
      {/* Animated progress bar */}
      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
        <div
          className="h-full transition-all duration-1000 ease-out shadow-[0_0_10px_currentColor]"
          style={{ 
            width: `${width}%`,
            backgroundColor: color,
            color: color
          }}
        />
      </div>

      {skill.tags && skill.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-3">
          {skill.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] text-white/50 bg-white/5 border border-white/10 rounded-md px-2 py-0.5"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </motion.div>
  )
}

export function SkillsPanel({ contentId }: { contentId: string }) {
  const activePanel = useUIState((s) => s.activePanelType)
  const isVisible = activePanel === 'skills'
  
  const content = usePortfolioContent(contentId)
  
  if (!content || content.type !== 'skills') return null
  const categories = content.data as SkillCategory[]

  const totalSkills = categories.reduce((sum, c) => sum + c.skills.length, 0)
  const expertCount = categories.reduce((sum, c) => sum + c.skills.filter(s => s.level >= 4).length, 0)

  return (
    <PortfolioModal
      isOpen={isVisible}
      title="Technical Expertise"
      subtitle={`${totalSkills} technologies across ${categories.length} domains`}
      icon="💻"
    >
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-white/5 rounded-xl p-4 text-center border border-white/10">
          <div className="text-3xl font-display text-[#FFB300]">{totalSkills}</div>
          <div className="text-[10px] text-white/50 uppercase tracking-widest mt-1">Technologies</div>
        </div>
        <div className="bg-white/5 rounded-xl p-4 text-center border border-white/10">
          <div className="text-3xl font-display text-[#A78BFA]">{expertCount}</div>
          <div className="text-[10px] text-white/50 uppercase tracking-widest mt-1">Advanced+</div>
        </div>
        <div className="bg-white/5 rounded-xl p-4 text-center border border-white/10">
          <div className="text-3xl font-display text-[#34D399]">{categories.length}</div>
          <div className="text-[10px] text-white/50 uppercase tracking-widest mt-1">Domains</div>
        </div>
      </div>

      {/* Categories */}
      <div className="space-y-10">
        {categories.map((category) => (
          <div key={category.id}>
            <SectionHeading className="mb-6">
              <span className="text-lg mr-2">{category.icon}</span>
              {category.name}
            </SectionHeading>
            <div className="space-y-4">
              {category.skills.map((skill) => (
                <SkillRow key={skill.name} skill={skill} categoryId={category.id} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </PortfolioModal>
  )
}
