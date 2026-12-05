'use client'

import { useUIState } from '@/stores/ui/useUIState'
import { AboutPanel } from '@/features/portfolio/components/AboutPanel'
import { SkillsPanel } from '@/features/portfolio/components/SkillsPanel'
import { EducationPanel } from '@/features/portfolio/components/EducationPanel'
import { ProjectPanel } from '@/features/portfolio/components/ProjectPanel'
import { TimelinePanel } from '@/features/portfolio/components/TimelinePanel'
// Import AchievementsPanel if needed, but for now we'll handle the basics.

export function PanelRenderer() {
  const activePanel = useUIState((s) => s.activePanelType)
  const activeContentId = useUIState((s) => s.activePanelContentId)

  if (!activePanel) return null

  switch (activePanel) {
    case 'about':
      return <AboutPanel />
    case 'timeline':
      return <TimelinePanel />
    case 'skills':
      return <SkillsPanel contentId={activeContentId!} />
    case 'education':
      return <EducationPanel contentId={activeContentId!} />
    case 'projects':
      return <ProjectPanel contentId={activeContentId!} />
    default:
      return null
  }
}