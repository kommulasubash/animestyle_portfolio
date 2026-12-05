'use client'

import { usePortfolioContent } from '@/features/portfolio/usePortfolioContent'
import { Project } from '@/features/portfolio/types'
import { PortfolioModal, SectionHeading } from './PortfolioModal'
import { useUIState } from '@/stores/ui/useUIState'

import { Button } from '@/components/ui/button'

export function ProjectPanel({ contentId }: { contentId: string }) {
  const activePanel = useUIState((s) => s.activePanelType)
  const isVisible = activePanel === 'projects'
  
  const content = usePortfolioContent(contentId)
  if (!content || content.type !== 'project') return null

  const project = content.data as Project

  return (
    <PortfolioModal
      isOpen={isVisible}
      title={project.title}
      subtitle={project.summary}
      icon="🚀"
      width="max-w-4xl"
    >
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Left Column - Details */}
        <div className="flex-1 space-y-8">
          <div>
            <SectionHeading>OVERVIEW</SectionHeading>
            <p className="text-sm text-slate-300 leading-7">
              {project.description}
            </p>
          </div>

          <div>
            <SectionHeading>KEY FEATURES</SectionHeading>
            <ul className="space-y-3">
              {project.features.map((feature, i) => (
                <li key={i} className="flex gap-3 text-sm text-slate-300">
                  <span className="text-[#FFB300] mt-0.5">✦</span>
                  <span className="flex-1 leading-relaxed">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Action Links */}
          <div className="flex flex-wrap gap-4 pt-4 border-t border-white/10">
            {project.githubUrl && (
              <Button 
                onClick={() => window.open(project.githubUrl, '_blank')}
                className="bg-white/10 hover:bg-white/20 text-white border border-white/20"
              >
                GitHub Repository
              </Button>
            )}
            {project.liveUrl && (
              <Button 
                onClick={() => window.open(project.liveUrl, '_blank')}
                className="bg-[#FFB300] hover:bg-[#FFB300]/90 text-black font-semibold"
              >
                Live Demo
              </Button>
            )}
          </div>
        </div>

        {/* Right Column - Media & Tech */}
        <div className="w-full md:w-80 flex flex-col gap-6 shrink-0">
          {/* Thumbnail / Image (Placeholder for now) */}
          <div className="w-full aspect-video bg-black/40 border border-white/10 rounded-xl overflow-hidden relative flex items-center justify-center">
            {project.images && project.images.length > 0 ? (
              <img src={project.images[0]} alt={project.title} className="w-full h-full object-cover opacity-80" />
            ) : (
              <div className="text-white/20 text-4xl">🖼️</div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          </div>

          {/* Tech Stack */}
          <div>
            <SectionHeading>TECHNOLOGIES</SectionHeading>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span 
                  key={tech}
                  className="text-xs text-white/70 px-2.5 py-1 bg-white/5 border border-white/10 rounded-md"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PortfolioModal>
  )
}
